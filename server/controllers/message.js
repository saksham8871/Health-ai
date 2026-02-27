import Message from "../models/Messages.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import Chat from "../models/ChatId.js";
import AiHandler from "../ai/aiServices.js";
export const sendMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { chatId, content, role, imageUrl } = req.body;
  let activeChatId = chatId;

  if (!activeChatId) {
    if (!content && !imageUrl) {
      res.status(400);
      throw new Error("Cannot start a chat without a message or an image.");
    }
  }
  const chatTitle = content
    ? content.length > 35
      ? content.substring(0, 35) + "..."
      : content
    : "Image Consultation";

  const newChat = await Chat.create({
    userId,
    title: chatTitle,
  });
  activeChatId = newChat._id;

  const newMessage = await Message.create({
    chatId: activeChatId,
    role: role || "user",
    content: "",
    imageUrl: imageUrl || null,
  });

  // const aiResponse = 
  // await Chat.findByIdAndUpdate(activeChatId, { updatedAt: Date.now() });
  res.status(201).json({
    success: true,
    chatId: activeChatId,
    data: newMessage,
   

  });
});

export const getChatMessages = asyncHandler(async (req, res) => {
  const {chatId} = req.params;
  const userId = req.user.id;

  const chatOwner = await Chat.findOne({ _id: chatId, userId });
  if (!chatOwner) {
    res.status(403);
    throw new Error("Not authorized to view these messages.");
  }
  
  const messages = await Message.find({ chatId }).sort({ createdAt: 1 });
  res.status(200).json({
        success: true,
        data: messages
    });
});
