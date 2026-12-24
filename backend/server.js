require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const deviceRoutes = require("./routes/deviceRoutes");
const monitoringRoutes = require("./routes/monitoringRoutes");
const incidentRoutes = require("./routes/incidentRoutes");

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(cors({
  origin(origin, callback) {
    // Permit non-browser clients (curl, local scripts) and configured browser origins.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 204
}));
app.use(express.json({ limit: "32kb", strict: true }));

app.get("/", (req, res) => {
  res.json({ message: "NetOps360 AI API is running", environment: process.env.NODE_ENV || "development" });
});

app.use("/api/devices", deviceRoutes);
app.use("/api/monitoring", monitoringRoutes);
app.use("/api/incidents", incidentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const status =
    error.status ||
    error.statusCode ||
    (error.name === "ValidationError" || error.name === "CastError" || error.type === "entity.parse.failed"
      ? 400
      : error.code === 11000
        ? 409
        : error.message === "Origin is not allowed by CORS"
          ? 403
          : 500);

  if (status >= 500) console.error(error);

  res.status(status).json({
    message: status >= 500 ? "Internal server error" : error.message
  });
});

const startServer = async () => {
  const port = Number(process.env.PORT || 5000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  await connectDB();

  return app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };
