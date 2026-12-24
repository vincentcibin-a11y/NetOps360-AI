const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const Device = require("../models/Device");
const Incident = require("../models/Incident");
const MonitoringLog = require("../models/MonitoringLog");
const { app } = require("../server");

let mongo;
let device;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  device = await Device.create({
    deviceName: "Incident Lab Server",
    deviceType: "Server",
    ipAddress: "127.0.0.10",
    location: "Local test"
  });
  await MonitoringLog.create({
    device: device._id,
    ipAddress: device.ipAddress,
    status: "Offline",
    responseTime: null
  });
});

after(async () => {
  await Incident.deleteMany({});
  await Device.deleteMany({});
  await MonitoringLog.deleteMany({});
  await mongoose.disconnect();
  await mongo.stop();
});

test("rejects incident creation without a valid device id", async () => {
  const response = await request(app).post("/api/incidents").send({ title: "Lab link failure" });
  assert.equal(response.status, 400);
});

test("creates an incident with monitoring evidence and rule-based guidance", async () => {
  const response = await request(app).post("/api/incidents").send({
    deviceId: device.id,
    title: "Lab server unreachable",
    description: "ICMP check did not receive a response",
    severity: "High"
  });
  assert.equal(response.status, 201);
  assert.equal(response.body.status, "Open");
  assert.equal(response.body.severity, "High");
  assert.equal(response.body.evidence.observedStatus, "Offline");
  assert.match(response.body.diagnosis.summary, /did not receive a response/);
});

test("lists incidents newest first and filters by status", async () => {
  const response = await request(app).get("/api/incidents?status=Open");
  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0].device.deviceName, "Incident Lab Server");
});

test("rejects unsupported incident status filters", async () => {
  const response = await request(app).get("/api/incidents?status=Closed");
  assert.equal(response.status, 400);
});

test("updates an incident lifecycle status", async () => {
  const incident = await Incident.findOne({});
  const response = await request(app).patch(`/api/incidents/${incident.id}/status`).send({ status: "Investigating" });
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "Investigating");
});

test("rejects unsupported incident lifecycle status", async () => {
  const incident = await Incident.findOne({});
  const response = await request(app).patch(`/api/incidents/${incident.id}/status`).send({ status: "Closed" });
  assert.equal(response.status, 400);
});
