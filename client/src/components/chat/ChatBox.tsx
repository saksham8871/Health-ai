import { ArrowUpIcon, Plus } from "lucide-react";
import { useState } from "react";
import { sendMessage } from "@/api/messages";
import { authClient } from "@/lib/auth-client";
import { generateAI } from "@/api/ai";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

interface ChatInputProps {
  chatId: string | null;
  setChatId: (id: string) => void;
  onAIComplete: () => void;
}

const ChatInput = ({ chatId, setChatId,onAIComplete }: ChatInputProps) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const { data: session } = authClient.useSession();
  const user = session?.user.id;
  const handleSend = async () => {
    if (!text.trim() || loading || !user) return;

    setLoading(true);

    const res = await sendMessage(text, chatId || undefined);

    const activeChatId = chatId ?? res.chatId;

    if (!chatId) {
      setChatId(activeChatId);
    }

    setText("");

    await generateAI({
      chatId: activeChatId,
      userId: user,
      messages: [{ role: "user", content: text }],
    });

    onAIComplete();
 

    setLoading(false);
  };
  return (
    <div className="flex justify-center w-4/6 px-4">
      <InputGroup className="relative w-full max-w-3xl">
        <InputGroupAddon className="absolute left-2 bottom-3">
          <InputGroupButton
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
          >
            <Plus className="h-4 w-4" />
            <span className="sr-only">Attach file</span>
          </InputGroupButton>
        </InputGroupAddon>

        <InputGroupTextarea
          placeholder="Ask, Search or Chat..."
          className="pl-14 pr-14 pb-6"
          onChange={(e) => setText(e.target.value)}
        />

        <InputGroupAddon className="absolute bottom-2 right-2">
          <InputGroupButton
            variant="default"
            size="icon-sm"
            className="rounded-full"
            onClick={handleSend}
            disabled={loading}
          >
            <ArrowUpIcon className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export default ChatInput;
