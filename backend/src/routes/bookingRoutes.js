import express from "express";
import {
	fetchSessionTiers,
	fetchShowDates,
	fetchShowSessions,
	fetchShowVenues,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/shows/:showId/dates", fetchShowDates);
router.get("/shows/:showId/sessions", fetchShowSessions);
router.get("/shows/:showId/venues", fetchShowVenues);
router.get("/sessions/:sessionId/tiers", fetchSessionTiers);

export default router;
