import express from "express";
import { checkHealth } from "../controllers/healthController.js";
import authRoutes from "./authRoutes.js";

const router = express.Router();

//health check route
router.get("/health", checkHealth); //routes

// Auth routes
router.use("/auth", authRoutes);

export default router;
