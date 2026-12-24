const { execFile } = require("child_process");
const { promisify } = require("util");
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const Device = require("../models/Device");
const MonitoringLog = require("../models/MonitoringLog");

const execFileAsync = promisify(execFile);
const router = express.Router();

// Device status is read-only through normal CRUD; monitoring updates it.
const editableFields = ["deviceName", "deviceType", "ipAddress", "location"];

const validateDevicePayload = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }
  const unsupportedFields = Object.keys(req.body).filter((field) => !editableFields.includes(field));
  if (unsupportedFields.length) {
    return res.status(400).json({ message: "Unsupported or read-only field(s) in request", fields: unsupportedFields });
  }
  next();
};

const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid device ID" });
  next();
};

router.get("/", async (req, res) => {
  const devices = await Device.find().sort({ createdAt: -1 }).lean();
  res.json(devices);
});

router.post("/", validateDevicePayload, async (req, res) => {
  const device = await Device.create(req.body);
  res.status(201).json(device);
});

router.get("/:id", validateId, async (req, res) => {
  const device = await Device.findById(req.params.id);
  if (!device) return res.status(404).json({ message: "Device not found" });
  res.json(device);
});

// Monitors only a registered device; execFile avoids shell interpretation.
router.post("/:id/monitor", validateId, async (req, res) => {
  const device = await Device.findById(req.params.id);
  if (!device) return res.status(404).json({ message: "Device not found" });
  const scriptPath = path.resolve(__dirname, "../../monitoring/monitor.py");
  const python = process.platform === "win32" ? "py" : "python3";
  const pythonArgs = process.platform === "win32"
    ? ["-3", scriptPath, device.ipAddress]
    : [scriptPath, device.ipAddress];
  try {
    const { stdout } = await execFileAsync(python, pythonArgs, { timeout: 6000, windowsHide: true, maxBuffer: 64 * 1024 });
    let result;
    try { result = JSON.parse(stdout); } catch {
      return res.status(502).json({ message: "Monitoring script returned invalid output" });
    }
    if (!["Online", "Offline", "Unknown"].includes(result.status)) {
      return res.status(502).json({ message: "Monitoring script returned an unexpected status" });
    }

    await MonitoringLog.create({
      device: device._id,
      ipAddress: result.ipAddress,
      status: result.status,
      responseTime: result.responseTime ?? null,
      error: result.error ?? null
    });

    if (result.status === "Online" || result.status === "Offline") {
      device.status = result.status;
      await device.save();
    }
    return res.json(result);
  } catch (error) {
    console.error("Device monitoring failed:", error.message);
    return res.status(502).json({ message: "Unable to run the device monitor. Check that Python and the ping utility are installed." });
  }
});

router.put("/:id", validateId, validateDevicePayload, async (req, res) => {
  if (Object.keys(req.body).length === 0) return res.status(400).json({ message: "Provide at least one editable device field to update" });
  const device = await Device.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after", runValidators: true, strict: "throw" });
  if (!device) return res.status(404).json({ message: "Device not found" });
  res.json(device);
});

router.delete("/:id", validateId, async (req, res) => {
  const device = await Device.findByIdAndDelete(req.params.id);
  if (!device) return res.status(404).json({ message: "Device not found" });
  res.json({ message: "Device deleted successfully", id: device._id });
});

module.exports = router;
