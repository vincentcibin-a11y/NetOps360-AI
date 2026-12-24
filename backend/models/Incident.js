const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema({
  device: { type: mongoose.Schema.Types.ObjectId, ref: "Device", required: true, index: true },
  title: { type: String, required: true, trim: true, minlength: 5, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 1000, default: "" },
  severity: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Medium" },
  status: { type: String, enum: ["Open", "Investigating", "Resolved"], default: "Open", index: true },
  evidence: {
    ipAddress: { type: String, required: true },
    observedStatus: { type: String, enum: ["Online", "Offline", "Unknown"], required: true },
    responseTime: { type: Number, default: null },
    checkedAt: { type: Date, default: null }
  },
  diagnosis: {
    summary: { type: String, required: true },
    recommendation: { type: String, required: true },
    basis: { type: String, required: true }
  }
}, { timestamps: true });

module.exports = mongoose.model("Incident", incidentSchema);
