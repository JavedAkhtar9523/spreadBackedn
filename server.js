// import express from "express";
// import cors from "cors";
// import connectDB from "./src/config/db.js";
// import authRoutes from "./src/routes/auth.routes.js";
// import profileRoutes from "./src/routes/profile.routes.js";
// import jobRoutes from "./src/routes/job.routes.js";
// import dotenv from "dotenv";
// dotenv.config();

// const app = express();

// // app.use(cors());
// const corsOptions = {
//   origin: [
//     "https://spread-frontend-deploy-krta.vercel.app", // 🔴 YOUR Vercel URL
//     "https://*.vercel.app", // All previews
//     "http://localhost:3000", // Local dev
//   ],
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
// };

// app.use(cors(corsOptions));
// app.use(express.json());

// connectDB();

// app.use("/api/user", authRoutes);
// app.use("/api/profile", profileRoutes);
// app.use("/api/jobs", jobRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// ===================================================================

import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import profileRoutes from "./src/routes/profile.routes.js";
import jobRoutes from "./src/routes/job.routes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// ✅ CRITICAL: CORS Configuration for Production
const corsOptions = {
  origin: [
    "http://localhost:3000", // Local development
    "http://localhost:3001", // Local development
    "https://spread-frontend-deploy-krta.vercel.app", // 🔴 REPLACE with your actual Vercel URL
    "https://your-app-git-main.vercel.app", // 🔴 Vercel preview URLs
    "https://*.vercel.app", // All Vercel preview deployments
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["Content-Length", "X-Request-Id"],
  maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options("*", cors(corsOptions));

app.use(express.json());

// Database connection
connectDB();

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Job Portal API is running",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    environment: process.env.NODE_ENV || "development",
    database: "connected",
  });
});

// Routes
app.use("/api/user", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/jobs", jobRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || "development"}`);
});
