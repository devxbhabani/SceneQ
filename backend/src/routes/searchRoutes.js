import express from "express";
import { searchCities, searchShows } from "../controllers/searchController.js";

const router = express.Router();

router.get("/shows", searchShows);
router.get("/cities", searchCities);

export default router;
