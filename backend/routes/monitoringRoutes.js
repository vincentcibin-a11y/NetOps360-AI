
const express = require("express");
const mongoose = require("mongoose");
const MonitoringLog = require("../models/MonitoringLog");

const router = express.Router();

router.get("/:deviceId", async (req, res) => {
  try {
    const { deviceId } = req.params;

    if (!mongoose.isValidObjectId(deviceId)) {
      return res.status(400).json({
        message: "Invalid device ID"
      });
    }

    const logs = await MonitoringLog.find({
      device: deviceId
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve monitoring history"
    });
  }
});

module.exports = router;
