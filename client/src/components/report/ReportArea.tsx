import { Badge } from "@/components/ui/badge.tsx";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { ArrowDownIcon } from "lucide-react"
import MedicalUploadPopover from "./Upload";


export default function Report() {
    
  return (
    
    <Table>
      <TableCaption>A list of current Reports.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Report Name</TableHead>
          <TableHead>Hospital</TableHead>
          <TableHead>Chat</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>View</TableHead>
          <TableHead>Download</TableHead>
          <TableHead>Delete</TableHead>
          
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">Website Redesign</TableCell>
          <TableCell className="font-medium">Das Medical</TableCell>
          <TableCell>
            <Badge variant="outline" size="lg">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-emerald-500"
              />
              Chat
            </Badge>
          </TableCell>
          
          <TableCell className="text-right">25/11/2025</TableCell>
          <TableCell>
            <Button variant={"outline"}>view</Button>
          </TableCell>
          <TableCell>
            <Button variant={"outline"}><ArrowDownIcon/></Button>
          </TableCell>
          <TableCell>
            <Button variant={"destructive"}>Delete</Button>
          </TableCell>
        </TableRow>
        
        
      </TableBody>
     
    </Table>
  );
}
