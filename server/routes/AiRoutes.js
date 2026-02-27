import express from "express";
import AiHandler from "../ai/aiServices.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", protect, AiHandler);

export default router;
