import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import { connectDB } from "./src/db.js";

const app = express();

console.log("Starting lead-api...");
console.log("Using MONGO_URI =", process.env.MONGO_URI);

// --- Security & middleware ---
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

// --- CORS (DEV: allow all localhost/127.0.0.1 + preflight) ---
app.use(cors({ origin: true, credentials: false }));
app.options("*", cors());

// --- Routes ---
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, service: "lead-api" })
);

// dynamically import your routes
app.use("/api/leads", (await import("./src/routes/lead.routes.js")).default);

// 404 fallback
app.use((req, res) =>
  res.status(404).json({ error: "Not Found", path: req.path })
);

const PORT = process.env.PORT || 4000;

// --- Error handling for crashes ---
process.on("unhandledRejection", (err) => {
  console.error("UnhandledRejection:", err);
  process.exit(1);
});
process.on("uncaughtException", (err) => {
  console.error("UncaughtException:", err);
  process.exit(1);
});

// --- Start server ---
connectDB()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
