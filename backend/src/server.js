import "./config/env.js";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(
		`[SceneQ server] Running in ${process.env.NODE_ENV || "DEVELOPMENT"} mode on "http://localhost:${PORT}"`,
	);
});
