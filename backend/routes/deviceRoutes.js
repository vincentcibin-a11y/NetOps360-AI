const express = require("express");
const mongoose = require("mongoose");
const Device = require("../models/Device");

const router = express.Router();

const allowedFields = ["deviceName", "deviceType", "ipAddress", "location", "status"];

const validateDevicePayload = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }

  const unknownFields = Object.keys(req.body).filter(
    (field) => !allowedFields.includes(field)
  );

  if (unknownFields.length) {
    return res.status(400).json({
      message: "Unsupported field(s) in request",
      fields: unknownFields
    });
  }

  next();
};

const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid device ID" });
  }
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

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.json(device);
});

router.put("/:id", validateId, validateDevicePayload, async (req, res) => {
  const updates = Object.fromEntries(
    Object.entries(req.body).filter(([field]) => field !== "_id")
  );

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one supported field to update" });
  }

  const device = await Device.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
    returnDocument: "after",
    strict: "throw"
  });

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.json(device);
});

router.delete("/:id", validateId, async (req, res) => {
  const device = await Device.findByIdAndDelete(req.params.id);

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.json({ message: "Device deleted successfully", id: device._id });
});

module.exports = router;
