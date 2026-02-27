import  { SideBar } from "@/components/chat/Sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import ReportArea from "@/components/report/ReportArea";
import { ReportHeader } from "@/components/report/ReportHeader";
import MedicalUploadPopover from "@/components/report/Upload";
export const ReportPage = () => {
  return (
    <SidebarProvider>
      <div>
        <SideBar />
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
          <ReportHeader/>
        </div>
        <div className="flex-1 justify-center overflow-y-auto ">
          <ReportArea/>
          
        </div>
      </div>
    </SidebarProvider>
  );
};
