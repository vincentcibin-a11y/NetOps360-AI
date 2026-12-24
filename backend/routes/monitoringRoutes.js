const express = require("express");
const mongoose = require("mongoose");
const MonitoringLog = require("../models/MonitoringLog");
const Device = require("../models/Device");

const router = express.Router();
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 100;

router.get("/:deviceId", async (req, res) => {
  try {
    const { deviceId } = req.params;

    if (!mongoose.isValidObjectId(deviceId)) {
      return res.status(400).json({ message: "Invalid device ID" });
    }

    const deviceExists = await Device.exists({ _id: deviceId });
    if (!deviceExists) {
      return res.status(404).json({ message: "Device not found" });
    }

    const requestedLimit = req.query.limit === undefined
      ? DEFAULT_LIMIT
      : Number(req.query.limit);

    if (!Number.isInteger(requestedLimit) || requestedLimit < 1 || requestedLimit > MAX_LIMIT) {
      return res.status(400).json({
        message: `limit must be an integer between 1 and ${MAX_LIMIT}`
      });
    }

    const logs = await MonitoringLog.find({ device: deviceId })
      .sort({ createdAt: -1, _id: -1 })
      .limit(requestedLimit)
      .select("device ipAddress status responseTime error createdAt")
      .lean();

    res.set("Cache-Control", "no-store");
    return res.json(logs);
  } catch (error) {
    console.error("Monitoring history query failed:", error.message);
    return res.status(500).json({ message: "Unable to retrieve monitoring history" });
  }
});

module.exports = router;
