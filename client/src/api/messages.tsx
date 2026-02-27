import api from "./api";

export interface Message{
    _id: string;
  chatId: string;
  role: "user" | "ai";
  content: string;
  createdAt: string;
}

interface SendMessageResponse {
  success: boolean;
  chatId: string;
  data: {
    _id: string;
    chatId: string;
    role: "user";
    content: string;
    createdAt: string;
  };
}
export const getChatMessages = async(chatId:string):Promise<Message[]> => {
    const res = await api.get(`/api/messages/${chatId}`);
  return res.data.data;
}


export const sendMessage = async (
  content: string,
  chatId?: string
): Promise<SendMessageResponse> => {
  const res = await api.post("/api/messages/send", {
    content,
    chatId,
  });

  return res.data;
};