import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Zap, Target, BarChart3 } from "lucide-react";
import { SwapModal } from "@/components/swap/SwapModal";

const QuickActions = () => {
  const [showSwapModal, setShowSwapModal] = useState(false);

  return (
    <>
      <SwapModal open={showSwapModal} onOpenChange={setShowSwapModal} />
    <Card className="bg-gradient-card border-border shadow-card">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={() => setShowSwapModal(true)}
            className="h-16 bg-gradient-primary hover:opacity-90 text-primary-foreground flex-col space-y-2"
          >
            <ArrowUpDown className="w-5 h-5" />
            <span className="text-sm font-medium">Swap</span>
          </Button>
          
          <Button variant="outline" className="h-16 border-border hover:bg-muted/50 flex-col space-y-2">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-medium">DCA</span>
          </Button>
          
          <Button variant="outline" className="h-16 border-border hover:bg-muted/50 flex-col space-y-2">
            <Target className="w-5 h-5" />
            <span className="text-sm font-medium">Limit Order</span>
          </Button>
          
          <Button variant="outline" className="h-16 border-border hover:bg-muted/50 flex-col space-y-2">
            <BarChart3 className="w-5 h-5" />
            <span className="text-sm font-medium">Analytics</span>
          </Button>
        </div>
      </div>
    </Card>
    </>
  );
};

export default QuickActions;