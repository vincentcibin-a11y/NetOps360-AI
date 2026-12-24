const express = require("express");
const mongoose = require("mongoose");
const Device = require("../models/Device");
const Incident = require("../models/Incident");
const { diagnoseDevice } = require("../services/diagnosticService");

const router = express.Router();
const severities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "Investigating", "Resolved"];

router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.status) {
    if (!statuses.includes(req.query.status)) return res.status(400).json({ message: "Invalid incident status" });
    filter.status = req.query.status;
  }
  const incidents = await Incident.find(filter).populate("device", "deviceName ipAddress deviceType").sort({ createdAt: -1 }).limit(100).lean();
  res.set("Cache-Control", "no-store");
  return res.json(incidents);
});

router.post("/", async (req, res) => {
  const { deviceId, title, description = "", severity = "Medium" } = req.body || {};
  if (!mongoose.isValidObjectId(deviceId)) return res.status(400).json({ message: "A valid deviceId is required" });
  if (typeof title !== "string" || title.trim().length < 5 || title.trim().length > 120) return res.status(400).json({ message: "title must contain 5 to 120 characters" });
  if (typeof description !== "string" || description.length > 1000) return res.status(400).json({ message: "description must be at most 1000 characters" });
  if (!severities.includes(severity)) return res.status(400).json({ message: "Invalid incident severity" });

  const device = await Device.findById(deviceId);
  if (!device) return res.status(404).json({ message: "Device not found" });
  const diagnosis = await diagnoseDevice(deviceId);
  const incident = await Incident.create({
    device: device._id,
    title: title.trim(),
    description: description.trim(),
    severity,
    evidence: {
      ipAddress: diagnosis.device.ipAddress,
      observedStatus: diagnosis.observedStatus,
      responseTime: diagnosis.responseTime,
      checkedAt: diagnosis.checkedAt
    },
    diagnosis: {
      summary: diagnosis.summary,
      recommendation: diagnosis.recommendation,
      basis: diagnosis.basis
    }
  });
  const populated = await Incident.findById(incident._id).populate("device", "deviceName ipAddress deviceType").lean();
  return res.status(201).json(populated);
});

router.patch("/:id/status", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid incident ID" });
  const { status } = req.body || {};
  if (!statuses.includes(status)) return res.status(400).json({ message: "status must be Open, Investigating or Resolved" });
  const incident = await Incident.findByIdAndUpdate(req.params.id, { status }, { returnDocument: "after", runValidators: true })
    .populate("device", "deviceName ipAddress deviceType");
  if (!incident) return res.status(404).json({ message: "Incident not found" });
  return res.json(incident);
});

module.exports = router;
