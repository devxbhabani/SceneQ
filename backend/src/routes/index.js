import express from "express";
import { checkHealth } from "../controllers/healthController.js";
import authRoutes from "./authRoutes.js";
import showRoutes from "./showRoutes.js";
import catalogMetaRoutes from "./catalogMetaRoutes.js";
import eventRoutes from "./eventRoutes.js";
import searchRoutes from "./searchRoutes.js";

const router = express.Router();

//health check route
router.get("/health", checkHealth); //routes

// Auth routes
router.use("/auth", authRoutes);
// show routes
router.use("/", showRoutes);
//catalog
router.use("/", catalogMetaRoutes);
//event
router.use("/events", eventRoutes);
//search
router.use("/search", searchRoutes);

export default router;
