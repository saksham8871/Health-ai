import Chat from "../models/ChatId.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import Message from "../models/Messages.js";

export const createChat = asyncHandler(async (req, res) => {
  const { userId } = req.body;
});

export const getUserChats = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const chats = await Chat.find({ userId }).sort({ updatedAt: -1 });

  res.status(200).json({
    success: true,
    data: chats,
  });
});

export const deleteChat = asyncHandler(async (req, res) => {
  const { chatId } = req.params;
  const userId = req.user.id;

  const chat = await Chat.findOne({ _id: chatId, userId });

  if (!chat) {
    res.status(404);
    throw new Error(
      "Chat not found or you do not have permission to delete it."
    );
  }

  await Chat.findByIdAndDelete(chatId);

  await Message.deleteMany({ chatId });

  res.status(200).json({
    success: true,
    message: "Conversation history cleared successfully.",
  });
});

export const updateChatTitle = asyncHandler(async (req, res) => {
    const { chatId } = req.params;
    const { title } = req.body;
    const userId = req.user.id;

    const chat = await Chat.findOneAndUpdate(
        { _id: chatId, userId },
        { title },
        { new: true }
    );

    if (!chat) {
        res.status(404);
        throw new Error("Chat not found.");
    }

    res.status(200).json({
        success: true,
        data: chat
    });
});
