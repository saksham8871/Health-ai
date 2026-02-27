import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useParams } from "react-router-dom";

import { getChatMessages, type Message } from "@/api/messages";
interface ChatWithIDProps {
  chatId: string | null;
  setChatId?: string | null;
    refreshKey: number;
}

export const ChatWithID = ({ chatId, refreshKey }: ChatWithIDProps) => {

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    if (!chatId) return;
    const fetchMessages = async () => {
      try {
        const data = await getChatMessages(chatId);
        setMessages(data);
      } catch (error) {
        console.error("failed to load messages", error);
      } finally {
        setloading(false);
      }
    };
    fetchMessages();
  }, [chatId,refreshKey]);

  if (loading) {
    return <p className="text-center">Loading messages...</p>;
  }
  return (
    <div>
      {messages.map((msg) => {
        if (!msg) return null;

        if (msg.role === "user") {
          return (
            <div key={msg._id} className="flex justify-end">
              <Card className="max-w-[60%] bg-zinc-900 border-none ">
                <CardContent className="px-4 text-sm">
                  {msg.content}
                </CardContent>
              </Card>
            </div>
          );
        }

        return (
          <div key={msg._id} className="flex items-start gap-3">
            <Card className="max-w-[70%] bg-background border-none">
              <CardContent className="p-4 text-[13px] sm:text-sm leading-relaxed">
                <div
                  className="
    prose prose-sm dark:prose-invert max-w-none
    prose-p:my-2
    prose-ul:my-3
    prose-li:my-1
  "
                >
                  <CardContent className="p-4 text-sm">
                    {msg.content}
                  </CardContent>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
};
