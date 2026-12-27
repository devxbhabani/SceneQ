import { z } from "zod";

export const reviewSchema = z.object({
	rating: z.coerce
		.number()
		.int("Rating must be a whole number")
		.min(1, "Rating must be at least 1")
		.max(5, "Rating cannot exceed 5"),
	title: z.string().trim().max(120, "Title too long").optional().default(""),
	comment: z
		.string()
		.trim()
		.min(3, "Comment must be at least 2 characters")
		.max(1000, "Comment too long"),
});
