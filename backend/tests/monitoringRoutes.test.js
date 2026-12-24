
const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const Device = require("../models/Device");
const MonitoringLog = require("../models/MonitoringLog");
const { app } = require("../server");

let mongo;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test("rejects an invalid device identifier", async () => {
  const response = await request(app).get("/api/monitoring/not-an-id");

  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Invalid device ID");
});

test("reports API availability", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.equal(response.body.message, "NetOps360 AI API is running");
});

test("returns JSON for an unknown route", async () => {
  const response = await request(app).get("/api/unknown");

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Route not found");
});

test("returns 404 when the device does not exist", async () => {
  const missingId = new mongoose.Types.ObjectId();

  const response = await request(app).get(`/api/monitoring/${missingId}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.message, "Device not found");
});

test("rejects a history limit outside the supported range", async () => {
  const device = await Device.create({
    deviceName: "History Limit Test",
    deviceType: "Server",
    ipAddress: "127.0.0.2",
    location: "Local test"
  });

  const response = await request(app)
    .get(`/api/monitoring/${device._id}?limit=101`);

  assert.equal(response.status, 400);
  assert.match(response.body.message, /between 1 and 100/);
});

test("returns recent records newest first and respects the limit", async () => {
  const device = await Device.create({
    deviceName: "History Ordering Test",
    deviceType: "Server",
    ipAddress: "127.0.0.3",
    location: "Local test"
  });

  const oldRecord = await MonitoringLog.create({
    device: device._id,
    ipAddress: "127.0.0.3",
    status: "Online",
    responseTime: 12,
    createdAt: new Date("2026-01-01T00:00:00.000Z")
  });

  const newRecord = await MonitoringLog.create({
    device: device._id,
    ipAddress: "127.0.0.3",
    status: "Offline",
    responseTime: null,
    createdAt: new Date("2026-01-02T00:00:00.000Z")
  });

  const response = await request(app)
    .get(`/api/monitoring/${device._id}?limit=1`);

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 1);
  assert.equal(response.body[0]._id, newRecord.id);
  assert.notEqual(response.body[0]._id, oldRecord.id);
});
