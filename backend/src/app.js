import express from "express";
import cors from "cors";
import morgan from "morgan";
import routes from "./routes/index.js";

const app = express();
app.set("trust proxy", 1);

// Global middleware
const clientUrls = (
	process.env.CLIENT_URL || "http://localhost:5173,http://localhost:5000"
)
	.split(",")
	.map((url) => url.trim().replace(/\/+$/, ""));

app.use(
	cors({
		origin: (origin, callback) => {
			if (!origin) return callback(null, true);
			const cleanOrigin = origin.replace(/\/+$/, "");
			if (
				clientUrls.includes("*") ||
				clientUrls.includes(cleanOrigin) ||
				cleanOrigin.endsWith(".vercel.app") ||
				(process.env.NODE_ENV !== "production" &&
					cleanOrigin.includes("localhost"))
			) {
				return callback(null, true);
			}
			return callback(new Error("Not allowed by CORS"));
		},
		credentials: true,
	}),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === "development") {
	app.use(morgan("dev"));
}

// API routes
const rawPrefix = process.env.API_PREFIX || "/api/v1";
const apiPrefix = rawPrefix.startsWith("/") ? rawPrefix : `/${rawPrefix}`;
app.use(apiPrefix, routes);

// Root route
app.get("/", (req, res) => {
	res.json({ message: "Welcome to SceneQ API" });
});

export default app;
