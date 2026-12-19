const express = require("express");
const Device = require("../models/Device");

const router = express.Router();

const requireObjectBody = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be an object" });
  }

  next();
};

router.get("/", async (req, res) => {
  const devices = await Device.find().sort({ createdAt: -1 });
  res.json(devices);
});

router.post("/", requireObjectBody, async (req, res) => {
  const device = await Device.create(req.body);
  res.status(201).json(device);
});

router.get("/:id", async (req, res) => {
  const device = await Device.findById(req.params.id);

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.json(device);
});

router.put("/:id", requireObjectBody, async (req, res) => {
  const device = await Device.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.json(device);
});

router.delete("/:id", async (req, res) => {
  const device = await Device.findByIdAndDelete(req.params.id);

  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  res.status(200).json({ message: "Device deleted successfully" });
});

module.exports = router;
