import "./config/env.js";
import app from "./app.js";
import { connectMongo } from "./config/mongo.js";

const PORT = process.env.PORT || 5000;

connectMongo()
	.then(() => {
		app.listen(PORT, () => {
			console.log(
				`[SceneQ server] Running in ${process.env.NODE_ENV || "DEVELOPMENT"} mode on "http://localhost:${PORT}"`,
			);
		});
	})
	.catch((err) => {
		console.error("[Mongo DB] connection failed:", err.message);
		process.exit(1);
	});
