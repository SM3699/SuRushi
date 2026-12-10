require("dotenv").config();

const dns = require("dns");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const authRoute = require("./routes/AuthRoutes");
const positionRoutes = require("./routes/PositionsRoutes");
const orderRoutes = require("./routes/OrdersRoutes");
const holdingsRoutes = require("./routes/HoldingsRoutes");
const fundsRoutes = require("./routes/FundsRoutes");
const dashboardRoutes = require("./routes/DashboardRoutes");
const tradeRoutes = require("./routes/TradeRoutes");
const marketRoutes = require("./routes/MarketRoutes");

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cookieParser());

const envOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set(
    [
      "http://localhost:3000",
      "http://localhost:3001",
      "https://surushi-web.onrender.com",
      "https://surushi-dashboard.onrender.com",
      process.env.FRONTEND_URL,
      process.env.DASHBOARD_URL,
      ...envOrigins,
    ].filter(Boolean)
  )
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

const isTestEnv = process.env.NODE_ENV === "test";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  skip: () => isTestEnv,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication requests, please try again shortly.",
  },
});

const tradeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  skip: () => isTestEnv,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Order rate limit exceeded, please slow down.",
  },
});

app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  return res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    service: "surushi-api",
    database: dbReady ? "connected" : "disconnected",
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.use("/api/auth", authLimiter, authRoute);
app.use("/api/positions", tradeLimiter, positionRoutes);
app.use("/api/funds", fundsRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/holdings", holdingsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/trades", tradeRoutes);
app.use("/api/market", marketRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || (err.message?.includes("CORS") ? 403 : 500);
  if (statusCode >= 500 && !isTestEnv) {
    console.error("[API Error]", err);
  }
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

const startServer = async () => {
  const PORT = process.env.PORT || 8080;
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    console.error("MONGO_URL environment variable is required");
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET environment variable is required");
    process.exit(1);
  }

  try {
    // Node's c-ares resolver on Windows can default to loopback only, breaking mongodb+srv SRV lookups.
    const dnsServers = dns.getServers();
    if (
      mongoUrl.startsWith("mongodb+srv://") &&
      (dnsServers.length === 0 || dnsServers.every((s) => s === "127.0.0.1" || s === "::1"))
    ) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    await mongoose.connect(mongoUrl);
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`SuRushi API listening on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
