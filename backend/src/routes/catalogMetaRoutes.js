import express from "express";
import { getCatalogMeta } from "../controllers/catalogMetaController.js";

const router = express.Router();

router.get("/catalog-meta", getCatalogMeta);

export default router;
