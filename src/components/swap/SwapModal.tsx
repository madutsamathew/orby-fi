import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SwapInterface } from "./SwapInterface";

interface SwapModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SwapModal = ({ open, onOpenChange }: SwapModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 bg-transparent border-none shadow-none">
        <SwapInterface />
      </DialogContent>
    </Dialog>
  );
};