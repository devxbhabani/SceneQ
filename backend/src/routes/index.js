import express from "express";
import { checkHealth } from "../controllers/healthController.js";

const router = express.Router();

//health check route
router.get("/health", checkHealth); //routes

export default router;
