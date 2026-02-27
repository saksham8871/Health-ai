import express from "express";

import { sendMessage, getChatMessages } from "../controllers/message.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.use(protect);
router.post('/send',sendMessage);

router.get('/:chatId',getChatMessages);

export default router;
