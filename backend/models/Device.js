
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
      trim: true,
      validate: {
        validator: (value) => {
          const parts = value.split(".");
          return (
            parts.length === 4 &&
            parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)
          );
        },
        message: "ipAddress must be a valid IPv4 address"
      }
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
