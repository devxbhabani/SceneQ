import express from "express";
import {
	getShow,
	listShows,
	listCities,
} from "../controllers/showController.js";

const router = express.Router();

router.get("/shows", listShows);
router.get("/shows/:id", getShow);
router.get("/cities", listCities);

export default router;
