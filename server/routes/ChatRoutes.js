import express from "express";
import {getUserChats,deleteChat,updateChatTitle} from "../controllers/chat.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.use(protect);

router.get('/',getUserChats);
router.patch('/:chatId',updateChatTitle);
router.delete('/:chatId',deleteChat);

export default router;