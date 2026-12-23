
const mongoose = require("mongoose");

const monitoringLogSchema = new mongoose.Schema(
  {
    device: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Device",
      required: true,
      index: true
    },
    ipAddress: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["Online", "Offline", "Unknown"],
      required: true
    },
    responseTime: {
      type: Number,
      default: null
    },
    error: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "MonitoringLog",
  monitoringLogSchema
);
