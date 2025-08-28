import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, QrCode, ExternalLink, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  walletType: string | null;
}

export const DepositModal = ({ open, onOpenChange, walletType }: DepositModalProps) => {
  const [selectedNetwork, setSelectedNetwork] = useState("solana");
  const { toast } = useToast();

  const depositAddress = "7Np4QxxxXbFxWpPZhGJUP6KzHcVqKoLhGhA9YjxN2xyz";
  const networks = [
    { id: "ethereum", name: "Ethereum", symbol: "ETH", logo: "⟠" },
    { id: "solana", name: "Solana", symbol: "SOL", logo: "◎" },
    { id: "bsc", name: "BSC", symbol: "BNB", logo: "🟡" },
  ];

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(depositAddress);
    toast({
      description: "Address copied to clipboard",
      duration: 2000,
    });
  };

  const generateQRCode = () => {
    // Mock QR code - in real app would generate actual QR code
    return "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzMzMzMzMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZmZmZmZiIgZm9udC1zaXplPSIxNCI+UVIgQ29kZTwvdGV4dD48L3N2Zz4=";
  };

  if (!walletType) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-popover border border-border z-50">
        <DialogHeader>
          <DialogTitle>Deposit to Wallet</DialogTitle>
        </DialogHeader>
        
        <Tabs value="deposit" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="convert">Convert</TabsTrigger>
            <TabsTrigger value="deposit">Deposit</TabsTrigger>
            <TabsTrigger value="buy">Buy</TabsTrigger>
          </TabsList>

          <TabsContent value="deposit" className="space-y-4 mt-4">
            {/* Network Selection */}
            <div className="space-y-2">
              <Label className="text-sm">Network</Label>
              <div className="flex gap-2">
                {networks.map((network) => (
                  <Button
                    key={network.id}
                    variant={selectedNetwork === network.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedNetwork(network.id)}
                    className="flex items-center gap-1"
                  >
                    <span>{network.logo}</span>
                    <span>{network.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Balance Display */}
            <div className="bg-secondary/50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Balance:</span>
                <span className="font-medium">0 {networks.find(n => n.id === selectedNetwork)?.symbol}</span>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
              <div className="text-sm text-warning">
                Only deposit {networks.find(n => n.id === selectedNetwork)?.symbol} through the {networks.find(n => n.id === selectedNetwork)?.name} network for this address.
              </div>
            </div>

            {/* QR Code */}
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-lg">
                <img 
                  src={generateQRCode()} 
                  alt="Deposit QR Code" 
                  className="w-32 h-32"
                />
              </div>
            </div>

            {/* Deposit Address */}
            <div className="space-y-2">
              <Label className="text-sm">Deposit Address</Label>
              <div className="flex gap-2">
                <Input 
                  value={depositAddress} 
                  readOnly 
                  className="font-mono text-xs"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyAddress}
                  className="px-3"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Help Links */}
            <div className="space-y-2 pt-2">
              <div className="text-xs text-muted-foreground">
                Don't have any {networks.find(n => n.id === selectedNetwork)?.symbol}?{" "}
                <Button variant="link" className="p-0 h-auto text-xs text-primary">
                  Buy through Coinbase
                </Button>
              </div>
              
              <Button 
                variant="default" 
                className="w-full bg-gradient-primary"
                onClick={() => onOpenChange(false)}
              >
                Copy Address
              </Button>
            </div>

            {/* Recent Deposits */}
            <div className="border-t border-border pt-4">
              <div className="text-sm font-medium mb-2">Recent Deposits</div>
              <div className="text-xs text-muted-foreground text-center py-4">
                No recent deposits
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};