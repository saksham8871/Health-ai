import { streamText } from "ai";
import { groq } from "@ai-sdk/groq";
import Message from "../models/Messages.js";
import Chat from "../models/ChatId.js";

export default async function AiHandler(req, res) {
  try {
    const { messages, chatId, userId } = req.body;


    if (!chatId || !userId) {
      return res.status(400).json({ error: "Missing chatId or userId" });
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ error: "Chat session not found" });
    }

    const lastUserMessage = messages[messages.length - 1];
    await Message.create({
      chatId,
      userId,
      role: "user",
      content: lastUserMessage.content,
    });
    const chatHistory = await Message.find({ chatId })
      .sort({ createdAt: 1 })
      .lean();

    const modelMessages = chatHistory.map((m) => ({
      role: m.role === "ai" ? "assistant" : "user",
      content: m.content,
    }));

 


    const result = await streamText({
      model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
      messages: modelMessages,
      system: "You are a helpful medical AI assistant.",
    });

    const fullText = await result.text;

    await Message.create({
      chatId,
      userId, 
      role: "ai",
      content: fullText,
    });

    console.log(" AI message saved to DB");

 
    return res.status(200).json({
      success: true,
      ai: fullText,
    });

  } catch (error) {
    console.error("AI ERROR:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: "Internal Server Error", details: error.message });
    }
  }
}