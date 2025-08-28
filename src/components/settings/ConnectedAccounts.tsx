import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Wallet, Plus, Trash2, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const connectedWallets = [
  {
    id: "1",
    name: "MetaMask",
    address: "0x742d35Cc6688C02532aB7b9a28eAdac0883e17f1",
    chain: "Ethereum",
    status: "Connected",
    balance: "$12,450.23"
  },
  {
    id: "2", 
    name: "Phantom",
    address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRsJoQKURm",
    chain: "Solana",
    status: "Connected",
    balance: "$8,234.56"
  },
  {
    id: "3",
    name: "WalletConnect",
    address: "0x8ba1f109551bD432803012645Hac136c22C3BA93",
    chain: "Polygon",
    status: "Disconnected",
    balance: "$0.00"
  }
];

const exchanges = [
  {
    id: "1",
    name: "Binance",
    status: "Connected",
    permissions: ["Read", "Trade"],
    lastSync: "2 minutes ago"
  },
  {
    id: "2",
    name: "Coinbase",
    status: "Pending",
    permissions: ["Read"],
    lastSync: "Never"
  }
];

export const ConnectedAccounts = () => {
  const { toast } = useToast();

  const handleDisconnect = (walletName: string) => {
    toast({
      title: "Wallet Disconnected",
      description: `${walletName} has been disconnected from your account.`,
    });
  };

  const handleConnect = () => {
    toast({
      title: "Connect Wallet",
      description: "Opening wallet connection modal...",
    });
  };

  return (
    <div className="space-y-6">
      {/* Connected Wallets */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-foreground">
              <Wallet className="w-5 h-5" />
              <span>Connected Wallets</span>
            </CardTitle>
            <Button onClick={handleConnect} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Wallet
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {connectedWallets.map((wallet) => (
            <div key={wallet.id} className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{wallet.name}</h4>
                      <Badge 
                        className={wallet.status === "Connected" 
                          ? "bg-success/20 text-success" 
                          : "bg-muted text-muted-foreground"
                        }
                      >
                        {wallet.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{wallet.chain}</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-medium text-foreground">{wallet.balance}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDisconnect(wallet.name)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Connected Exchanges */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-foreground">Exchange Connections</CardTitle>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Exchange
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {exchanges.map((exchange) => (
            <div key={exchange.id} className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-warning/20 rounded-full flex items-center justify-center">
                    <span className="text-warning font-bold">{exchange.name[0]}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{exchange.name}</h4>
                      <Badge 
                        className={exchange.status === "Connected" 
                          ? "bg-success/20 text-success" 
                          : "bg-warning/20 text-warning"
                        }
                      >
                        {exchange.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Permissions: {exchange.permissions.join(", ")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Last sync: {exchange.lastSync}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    Configure
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Account Summary */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Account Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground">Wallets</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-xs text-muted-foreground">Exchanges</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">5</p>
              <p className="text-xs text-muted-foreground">Chains</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success">$20.7K</p>
              <p className="text-xs text-muted-foreground">Total Value</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};