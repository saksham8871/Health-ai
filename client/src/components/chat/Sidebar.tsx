import {
  Home,
  ClipboardPlus,
  Pill,
  MessageSquare,
 
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";
import { authClient } from "@/lib/auth-client";
import { useState,useEffect } from "react";
import { getUserChats, type Chat } from "@/api/chats";

import { useLocation, NavLink } from "react-router-dom";

// Menu items.
const items = [
  { title: "Home", url: "/", icon: Home },
  { title: "Chat", url: "/chat", icon: MessageSquare },
  { title: "Report", url: "/reports", icon: ClipboardPlus },
  { title: "Medicines", url: "/medicine", icon: Pill },
];

interface SidebarProps {
  setChatId: (id: string) => void;
}

export const SideBar: React.FC<SidebarProps> = ({ setChatId }) => {

  const [Chat,setChats] = useState<Chat[]>([]);
  useEffect(()=>{
    const loadChats = async()=>{
      const data = await getUserChats();
      setChats(data);
    }
    loadChats()
  },[])
 

  const { pathname } = useLocation();
  const isChatRoute = pathname.startsWith("/chat");
  return (
    <Sidebar className="h-screen">
      <SidebarContent className="flex flex-col h-full overflow-hidden">
        <SidebarGroup>
          <SidebarGroupLabel>MediLens</SidebarGroupLabel>
          <SidebarGroupContent className="flex-none">
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <hr className="mx-4 border-muted/50" />

        {isChatRoute && (
          <SidebarGroup className="flex-1 overflow-y-auto custom-scrollbar">
            <SidebarGroupLabel className="sticky top-0 bg-sidebar z-10 py-2">
              Recent Chats
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {Chat.map((chat) => (
                  <SidebarMenuItem key={chat._id}>
                    <SidebarMenuButton
                      className="text-muted-foreground hover:text-foreground"
                      onClick={() => setChatId(chat._id.toString())}
                    >
                      <span className="truncate">{chat.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        <Button
          variant={"outline"}
          size="sm"
          className="hover:!bg-red-600"
          onClick={() => authClient.signOut()}
        >
          Logout
        </Button>
        <div className="p-4">
          <p className="text-xs text-muted-foreground">© 2026 MediLens</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
