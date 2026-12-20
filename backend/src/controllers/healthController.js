export const checkHealth = (req, res) => {
	res.status(200).json({
		status: "success",
		message: "SceneQ API is healthy and running",
		timestamp: new Date().toISOString(),
	});
};
