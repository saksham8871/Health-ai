import api from "./api";

export interface Chat {
  _id: string;
  title: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const getUserChats = async (): Promise<Chat[]> => {
  const res = await api.get("/api/chats");
  return res.data.data;
};

export const updateChatTitle = async (
  chatId: string,
  title: string
): Promise<Chat> => {
  const res = await api.patch(`/api/chats/${chatId}`, { title });
  return res.data.data;
};

export const deleteChat = async (chatId: string): Promise<void> => {
  await api.delete(`/api/chats/${chatId}`);
};
