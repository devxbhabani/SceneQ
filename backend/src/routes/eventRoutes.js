import express from "express";
import {
	createReview,
	getEventDetials,
} from "../controllers/eventController.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import { reviewSchema } from "../validators/eventValidator.js";

const router = express.Router();

router.get("/:shoeId/details", getEventDetials);
router.post(
	"/:showId/reviews",
	requireAuth,
	validate(reviewSchema),
	createReview,
);

export default router;
