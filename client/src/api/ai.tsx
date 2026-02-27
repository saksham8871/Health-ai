import api from "./api";
// import { AIMessage } from "@/types/ai";
export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}


interface GenerateAIParams {
  chatId: string;
  userId: string;
  messages: AIMessage[];
}

export const generateAI = async ({
  chatId,
  userId,
  messages,
}: GenerateAIParams) => {
  await api.post("/api/ai", {
    chatId,
    userId,
    messages,
  });
};
