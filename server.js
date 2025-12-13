import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import profileRoutes from "./src/routes/profile.routes.js";
import jobRoutes from "./src/routes/job.routes.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

// app.use(cors());
const corsOptions = {
  origin: [
    "https://spread-frontend-deploy-krta.vercel.app", // 🔴 YOUR Vercel URL
    "https://*.vercel.app", // All previews
    "http://localhost:3000", // Local dev
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
};

app.use(cors(corsOptions));
app.use(express.json());

connectDB();

app.use("/api/user", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/jobs", jobRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
