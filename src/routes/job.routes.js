import express from "express";
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  getFeaturedJobs,
  toggleJobStatus,
} from "../controllers/job.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Public routes (no auth required)
router.get("/all", getAllJobs);
router.get("/featured", getFeaturedJobs);
router.get("/:id", getJobById);

// Protected routes (auth required)
router.post("/create", authMiddleware, createJob);
router.get("/my/jobs", authMiddleware, getMyJobs);
router.put("/update/:id", authMiddleware, updateJob);
router.delete("/delete/:id", authMiddleware, deleteJob);
router.patch("/toggle-status/:id", authMiddleware, toggleJobStatus);

export default router;
