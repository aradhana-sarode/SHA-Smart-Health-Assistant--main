import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./src/config/db.js";

import healthRoutes from "./src/routes/health.routes.js";
import aiRoutes from "./src/routes/ai.routes.js";
import chatRoutes from "./src/routes/chat.routes.js";
import emergencyRoutes from "./src/routes/emergency.routes.js";
import tipRoutes from "./src/routes/tip.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import vaultRoutes from "./src/routes/vault.routes.js";

dotenv.config();

const app = express();

/* ==============================
   CORS CONFIG (Frontend Ready)
================================= */

// Replace this with your actual frontend URL after deploy
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  "http://localhost:5000",
  "https://sha-smart-health-assistant-1.onrender.com"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow Postman or mobile tools
      if (
        allowedOrigins.includes(origin) ||
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:")
      ) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// Support up to 25MB for medical PDF reports and high-res images
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

/* ==============================
   TEST ROUTES
================================= */

app.get("/", (req, res) => {
  res.send("Smart Health API Running 🚀");
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Backend running" });
});

/* ==============================
   API ROUTES
================================= */

app.use("/api/auth", authRoutes);
app.use("/api/health-tracker", healthRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/tip", tipRoutes);
app.use("/api/vault", vaultRoutes);

/* ==============================
   START SERVER
================================= */

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
