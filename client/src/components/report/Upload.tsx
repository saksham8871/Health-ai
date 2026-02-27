"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; 
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { FileUp, Hospital, Activity } from "lucide-react";

export default function MedicalUploadPopover() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="default" />}>
        <FileUp className="mr-2 h-4 w-4" />
        Upload Medical Report
      </PopoverTrigger>
      
      <PopoverPopup className="w-96 p-4">
        <div className="mb-4">
          <PopoverTitle className="text-lg font-semibold flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            New Analysis
          </PopoverTitle>
          <PopoverDescription>
            Upload your report for AI simplification.
          </PopoverDescription>
        </div>

        <form className="space-y-4">
         
          <div className="space-y-2">
            <Label htmlFor="report-name">Report Name</Label>
            <Input 
              id="report-name" 
              placeholder="e.g., Blood Test, MRI Scan" 
              required 
            />
          </div>

    
          <div className="space-y-2">
            <Label htmlFor="hospital-name" className="flex items-center gap-1">
              <Hospital className="h-3 w-3" /> Hospital/Lab Name
            </Label>
            <Input 
              id="hospital-name" 
              placeholder="e.g., City General Hospital" 
            />
          </div>

       
          <div className="space-y-2">
            <Label htmlFor="file-upload">Medical File (PDF or Image)</Label>
            <Input 
              id="file-upload" 
              type="file" 
              className="cursor-pointer file:text-blue-600 file:font-semibold"
              accept=".pdf,.jpg,.png"
            />
          </div>

          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </PopoverPopup>
    </Popover>
  );
}