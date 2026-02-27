import  { SideBar } from "@/components/chat/Sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ChatArea } from "@/components/chat/ChatArea";
import { Chatheader } from "@/components/chat/ChatHeader";
import { ChatWithID } from "@/components/chat/ChatId";
import ChatInput from "@/components/chat/ChatBox";
import { useState } from "react";

export const ChatPage = () => {
 const [chatId,setChatId] = useState<string|null>(null);
//  const [chatId, setChatId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <SidebarProvider>
      <div>
        <SideBar setChatId={setChatId} />
      </div>

      <SidebarTrigger
        className="
          
          top-4
          left-4
          z-50
        "
      />

      <div className="flex flex-col h-screen w-full">
        <div>
          <Chatheader />
        </div>
        <div className="flex-1 flex justify-center  overflow-y-auto">
          <ChatArea chatId={chatId} refreshKey={refreshKey} />
        </div>
     
          <div className="pb-20 flex justify-center">
            <ChatInput chatId={chatId} setChatId={setChatId}  onAIComplete={() => setRefreshKey((k) => k + 1)}/>
          </div>
        
      </div>
    </SidebarProvider>
  );
};
