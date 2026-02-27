import StatsSection from "./CallToAction";
import { useState } from "react";
import { ChatWithID } from "./ChatId";

interface ChatAreaProps {
  chatId: string | null;
  refreshKey: number;
}
export const ChatArea = ({ chatId, refreshKey }: ChatAreaProps) => {


 return (
  <>
    {!chatId ? (
      <div
        className="bg-orange flex flex-col justify-center w-full max-w-4xl min-w-0 pb-4 h-full mx-auto"
      >
        <StatsSection />
      </div>
    ) : (
      <div className="flex flex-col overflow-y-auto   w-full max-w-4xl min-w-0 pb-4 h-full mx-auto">
        <ChatWithID  chatId={chatId} refreshKey={refreshKey}/>
      </div>
      
    )}
  </>
);

};
