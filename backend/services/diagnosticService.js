const Device = require("../models/Device");
const MonitoringLog = require("../models/MonitoringLog");

function buildDiagnosis(device, latestLog) {
  const observedStatus = latestLog?.status || device.status || "Unknown";
  const responseTime = latestLog?.responseTime ?? null;

  if (observedStatus === "Offline") {
    return {
      observedStatus,
      responseTime,
      summary: "The latest ICMP check did not receive a response. This does not prove the device is powered off.",
      recommendation: "Verify power and link indicators in the authorised lab, check the device IP and subnet configuration, and confirm that ICMP is permitted.",
      basis: "Latest stored monitoring status is Offline."
    };
  }
  if (observedStatus === "Online" && responseTime !== null && responseTime >= 150) {
    return {
      observedStatus,
      responseTime,
      summary: "The device responded, but the measured round-trip time is relatively high for this basic lab check.",
      recommendation: "Repeat the check, compare several observations, and inspect the simulated link utilisation and topology before concluding there is a fault.",
      basis: `Latest stored monitoring status is Online with a measured response time of ${responseTime} ms. The 150 ms threshold is a demonstration heuristic, not an SLA.`
    };
  }
  if (observedStatus === "Online") {
    return {
      observedStatus,
      responseTime,
      summary: "The latest ICMP check received a response. No reachability failure is indicated by this observation.",
      recommendation: "Continue monitoring and compare future observations. ICMP reachability alone does not verify application or service health.",
      basis: responseTime === null ? "Latest stored monitoring status is Online." : `Latest stored monitoring status is Online with a measured response time of ${responseTime} ms.`
    };
  }
  return {
    observedStatus: "Unknown",
    responseTime: null,
    summary: "There is no conclusive monitoring observation available for this device.",
    recommendation: "Run a new check against this registered, authorised lab device and verify that Python and the system ping utility are available.",
    basis: "No usable monitoring record or conclusive device status was found."
  };
}

async function diagnoseDevice(deviceId) {
  const device = await Device.findById(deviceId).lean();
  if (!device) return null;
  const latestLog = await MonitoringLog.findOne({ device: deviceId }).sort({ createdAt: -1, _id: -1 }).lean();
  return {
    device: { id: device._id, deviceName: device.deviceName, ipAddress: device.ipAddress },
    ...buildDiagnosis(device, latestLog),
    checkedAt: latestLog?.createdAt || null,
    generatedAt: new Date().toISOString(),
    method: "Rule-based diagnostic guidance (not an AI model)"
  };
}

module.exports = { buildDiagnosis, diagnoseDevice };
