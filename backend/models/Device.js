const mongoose = require("mongoose");
const { isIPv4 } = require("net");

const deviceSchema = new mongoose.Schema({
  deviceName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  deviceType: { type: String, enum: ["Router", "Switch", "Server", "Access Point", "Firewall"], required: true },
  ipAddress: { type: String, required: true, unique: true, trim: true, validate: { validator: isIPv4, message: "ipAddress must be a valid IPv4 address" } },
  location: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: ["Online", "Offline", "Unknown"], default: "Unknown" }
}, { timestamps: true });

module.exports = mongoose.model("Device", deviceSchema);
