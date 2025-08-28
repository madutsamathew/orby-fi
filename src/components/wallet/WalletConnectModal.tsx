import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, Shield, Smartphone, Globe } from "lucide-react";

interface WalletOption {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: "browser" | "mobile" | "hardware" | "exchange";
  supported: boolean;
}

interface WalletConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WalletConnectModal = ({ open, onOpenChange }: WalletConnectModalProps) => {
  const walletOptions: WalletOption[] = [
    {
      id: "metamask",
      name: "MetaMask",
      description: "Connect using browser extension",
      icon: "🦊",
      type: "browser",
      supported: true
    },
    {
      id: "phantom",
      name: "Phantom",
      description: "Solana wallet for DeFi",
      icon: "👻",
      type: "browser",
      supported: true
    },
    {
      id: "coinbase",
      name: "Coinbase Wallet",
      description: "Self-custody wallet by Coinbase",
      icon: "🔵",
      type: "browser",
      supported: true
    },
    {
      id: "walletconnect",
      name: "WalletConnect",
      description: "Connect with WalletConnect",
      icon: "🔗",
      type: "mobile",
      supported: true
    },
    {
      id: "ledger",
      name: "Ledger",
      description: "Hardware wallet",
      icon: "🔒",
      type: "hardware",
      supported: true
    },
    {
      id: "trezor",
      name: "Trezor",
      description: "Hardware wallet",
      icon: "🛡️",
      type: "hardware",
      supported: true
    },
    {
      id: "binance",
      name: "Binance",
      description: "Connect exchange account",
      icon: "🟡",
      type: "exchange",
      supported: false
    },
    {
      id: "coinbase-exchange",
      name: "Coinbase Pro",
      description: "Connect exchange account",
      icon: "📈",
      type: "exchange",
      supported: false
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "browser": return <Globe className="w-4 h-4" />;
      case "mobile": return <Smartphone className="w-4 h-4" />;
      case "hardware": return <Shield className="w-4 h-4" />;
      case "exchange": return <Wallet className="w-4 h-4" />;
      default: return <Wallet className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "browser": return "bg-blue-500/20 text-blue-400";
      case "mobile": return "bg-green-500/20 text-green-400";
      case "hardware": return "bg-purple-500/20 text-purple-400";
      case "exchange": return "bg-orange-500/20 text-orange-400";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const handleWalletConnect = (walletId: string) => {
    if (walletOptions.find(w => w.id === walletId)?.supported) {
      // Mock connection logic
      console.log(`Connecting to ${walletId}...`);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-popover border border-border z-50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Connect Wallet
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-2">
          {walletOptions.map((wallet) => (
            <Button
              key={wallet.id}
              variant="ghost"
              onClick={() => handleWalletConnect(wallet.id)}
              disabled={!wallet.supported}
              className="w-full h-auto p-4 justify-start hover:bg-accent"
            >
              <div className="flex items-center gap-4 w-full">
                <span className="text-2xl">{wallet.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium">{wallet.name}</div>
                  <div className="text-sm text-muted-foreground">{wallet.description}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getTypeColor(wallet.type)}>
                    {getTypeIcon(wallet.type)}
                    <span className="ml-1 capitalize">{wallet.type}</span>
                  </Badge>
                  {!wallet.supported && (
                    <Badge variant="secondary" className="text-xs">
                      Soon
                    </Badge>
                  )}
                </div>
              </div>
            </Button>
          ))}
        </div>

        <div className="pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground text-center">
            By connecting a wallet, you agree to our Terms of Service and Privacy Policy.
            <br />
            Your private keys remain secure and under your control.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};