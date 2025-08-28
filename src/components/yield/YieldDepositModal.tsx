import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Info, Wallet, TrendingUp, Shield, Clock, ArrowUpDown, Repeat } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface YieldDepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  strategy: any;
}

export const YieldDepositModal = ({ open, onOpenChange, strategy }: YieldDepositModalProps) => {
  const [amount, setAmount] = useState("");
  const [isDepositing, setIsDepositing] = useState(false);
  const [fromToken, setFromToken] = useState("USDC");
  const [swapAmount, setSwapAmount] = useState("");
  const [isSwapping, setIsSwapping] = useState(false);
  const { toast } = useToast();

  if (!strategy) return null;

  const handleSwap = async () => {
    setIsSwapping(true);
    // Simulate swap process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Swap Successful",
      description: `Swapped ${swapAmount} ${fromToken} to ${swapAmount} ${strategy.asset}`,
    });
    
    setIsSwapping(false);
    setAmount(swapAmount);
    setSwapAmount("");
  };

  const handleSwapAndDeposit = async () => {
    if (fromToken !== strategy.asset && swapAmount) {
      await handleSwap();
    }
    await handleDeposit();
  };

  const handleDeposit = async () => {
    setIsDepositing(true);
    // Simulate deposit process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Deposit Successful",
      description: `Successfully deposited ${amount} ${strategy.asset} to ${strategy.protocol}`,
    });
    
    setIsDepositing(false);
    setAmount("");
    onOpenChange(false);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-success/20 text-success";
      case "Medium": return "bg-warning/20 text-warning";
      case "High": return "bg-destructive/20 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground flex items-center space-x-2">
            <span className="text-2xl">{strategy.icon}</span>
            <span>{strategy.protocol} - {strategy.asset}</span>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="deposit" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="deposit">Deposit</TabsTrigger>
            <TabsTrigger value="swap">Swap & Deposit</TabsTrigger>
            <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
          </TabsList>
          
          <TabsContent value="deposit" className="space-y-4 mt-6">
            {/* Strategy Info */}
            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-sm text-muted-foreground">Current APY</span>
                </div>
                <span className="text-lg font-bold text-success">{strategy.apy}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TVL:</span>
                  <span className="text-foreground">{strategy.tvl}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Risk:</span>
                  <Badge className={`text-xs ${getRiskColor(strategy.risk)}`}>
                    {strategy.risk}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Deposit Form */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount" className="text-foreground">
                  Amount to Deposit
                </Label>
                <div className="mt-2 relative">
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pr-20"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{strategy.asset}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-1">
                  <Wallet className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Available:</span>
                </div>
                <span className="text-foreground">1,250.00 {strategy.asset}</span>
              </div>

              <div className="flex space-x-2">
                {["25%", "50%", "75%", "MAX"].map((percentage) => (
                  <Button
                    key={percentage}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      const maxAmount = 1250;
                      const pct = percentage === "MAX" ? 100 : parseInt(percentage);
                      setAmount(((maxAmount * pct) / 100).toString());
                    }}
                  >
                    {percentage}
                  </Button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Transaction Summary */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">You will deposit:</span>
                <span className="text-foreground font-medium">
                  {amount || "0"} {strategy.asset}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated yearly earnings:</span>
                <span className="text-success font-medium">
                  {amount ? ((parseFloat(amount) * parseFloat(strategy.apy)) / 100).toFixed(2) : "0"} {strategy.asset}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gas fee:</span>
                <span className="text-foreground">~$2.50</span>
              </div>
            </div>

            {/* Strategy Features */}
            <div className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Info className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Strategy Features</span>
              </div>
              <div className="space-y-1">
                {strategy.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2 text-xs">
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleDeposit}
              disabled={!amount || isDepositing}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              {isDepositing ? "Depositing..." : `Deposit ${amount || "0"} ${strategy.asset}`}
            </Button>
          </TabsContent>
          
          <TabsContent value="swap" className="space-y-4 mt-6">
            {/* Swap Interface */}
            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center space-x-2 mb-3">
                <Repeat className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Swap to {strategy.asset}</span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-foreground text-sm">From</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={swapAmount}
                        onChange={(e) => setSwapAmount(e.target.value)}
                        className="flex-1"
                      />
                      <Select value={fromToken} onValueChange={setFromToken}>
                        <SelectTrigger className="w-24 bg-background border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border shadow-lg z-50">
                          <SelectItem value="USDC">USDC</SelectItem>
                          <SelectItem value="USDT">USDT</SelectItem>
                          <SelectItem value="DAI">DAI</SelectItem>
                          <SelectItem value="ETH">ETH</SelectItem>
                          <SelectItem value="SOL">SOL</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Available: 2,500.00 {fromToken}</span>
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs"
                        onClick={() => setSwapAmount("2500")}
                      >
                        Max
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <div className="p-2 bg-background border border-border rounded-full">
                    <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                
                <div>
                  <Label className="text-foreground text-sm">To</Label>
                  <div className="mt-2">
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={swapAmount}
                        readOnly
                        className="flex-1 bg-muted"
                      />
                      <div className="w-24 flex items-center justify-center text-sm text-muted-foreground bg-muted rounded-md border border-border">
                        {strategy.asset}
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Rate: 1 {fromToken} = 1 {strategy.asset}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Transaction Summary */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">You will swap:</span>
                <span className="text-foreground font-medium">
                  {swapAmount || "0"} {fromToken}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">You will receive:</span>
                <span className="text-foreground font-medium">
                  {swapAmount || "0"} {strategy.asset}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Then deposit to earn:</span>
                <span className="text-success font-medium">
                  {swapAmount ? ((parseFloat(swapAmount) * parseFloat(strategy.apy)) / 100).toFixed(2) : "0"} {strategy.asset}/year
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total gas fees:</span>
                <span className="text-foreground">~$5.00</span>
              </div>
            </div>

            <Button 
              onClick={handleSwapAndDeposit}
              disabled={!swapAmount || isSwapping || isDepositing}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              {isSwapping ? "Swapping..." : isDepositing ? "Depositing..." : 
               `Swap & Deposit ${swapAmount || "0"} ${fromToken}`}
            </Button>
          </TabsContent>
          
          <TabsContent value="withdraw" className="space-y-4 mt-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No active positions in this strategy
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};