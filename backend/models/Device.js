
const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    deviceName: {
      type: String,
      required: true,
      trim: true
    },

    deviceType: {
      type: String,
      enum: ["Router", "Switch", "Server", "Access Point", "Firewall"],
      required: true
    },

    ipAddress: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ["Online", "Offline", "Unknown"],
      default: "Unknown"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Device", deviceSchema);
