import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wallet, Plus, Shield, Eye, MoreVertical, ExternalLink, Filter } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

interface ConnectedWallet {
  id: string;
  name: string;
  type: string;
  address: string;
  balance: number;
  chain: string;
  status: "connected" | "disconnected" | "error";
  isHardware: boolean;
  isReadOnly: boolean;
  logo: string;
}

interface WalletDashboardProps {
  onConnectWallet: () => void;
  onDeposit: (walletType: string) => void;
  selectedAccount?: string;
  onAccountChange?: (account: string) => void;
}

export const WalletDashboard = ({ onConnectWallet, onDeposit, selectedAccount = "all", onAccountChange }: WalletDashboardProps) => {
  const connectedWallets: ConnectedWallet[] = [
    {
      id: "1",
      name: "MetaMask",
      type: "metamask",
      address: "0x1234...5678",
      balance: 45000,
      chain: "Ethereum",
      status: "connected",
      isHardware: false,
      isReadOnly: false,
      logo: "🦊"
    },
    {
      id: "2",
      name: "Phantom",
      type: "phantom",
      address: "7Np4...xyz9",
      balance: 25000,
      chain: "Solana",
      status: "connected",
      isHardware: true,
      isReadOnly: false,
      logo: "👻"
    },
    {
      id: "3",
      name: "Coinbase Wallet",
      type: "coinbase",
      address: "0x9abc...def0",
      balance: 12000,
      chain: "Ethereum",
      status: "error",
      isHardware: false,
      isReadOnly: false,
      logo: "🔵"
    },
    {
      id: "4",
      name: "Watch Wallet",
      type: "watch",
      address: "0x5555...7777",
      balance: 5542.45,
      chain: "Ethereum",
      status: "connected",
      isHardware: false,
      isReadOnly: true,
      logo: "👁️"
    }
  ];

  const mockAccounts = [
    { id: "all", name: "All Accounts", type: "all" },
    { id: "metamask", name: "MetaMask", type: "wallet", address: "0x1234...5678" },
    { id: "phantom", name: "Phantom", type: "wallet", address: "9WzD...7KpL" },
    { id: "ledger", name: "Ledger", type: "hardware", address: "0xabcd...efgh" },
    { id: "coinbase", name: "Coinbase Wallet", type: "wallet", address: "0x9876...5432" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "bg-profit/20 text-profit";
      case "disconnected": return "bg-muted/20 text-muted-foreground";
      case "error": return "bg-loss/20 text-loss";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "connected": return "Connected";
      case "disconnected": return "Disconnected";
      case "error": return "Needs Attention";
      default: return "Unknown";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Wallet className="w-6 h-6" />
          Connected Wallets
        </h2>
        <div className="flex items-center gap-4">
          <Button onClick={onConnectWallet} className="bg-gradient-primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Wallet
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {connectedWallets.map((wallet) => (
          <Card key={wallet.id} className="hover:bg-accent/50 cursor-pointer">
            <CardContent className="p-4">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{wallet.logo}</span>
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {wallet.name}
                        {wallet.isHardware && (
                          <div title="Hardware Wallet">
                            <Shield className="w-3 h-3 text-profit" />
                          </div>
                        )}
                        {wallet.isReadOnly && (
                          <div title="Read Only">
                            <Eye className="w-3 h-3 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {wallet.address} • {wallet.chain}
                      </div>
                    </div>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border border-border z-50">
                      <DropdownMenuItem onClick={() => onDeposit(wallet.type)}>
                        Deposit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="w-3 h-3 mr-2" />
                        View on Explorer
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-loss">
                        Disconnect
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Balance */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Balance</div>
                    <div className="text-xl font-bold">${wallet.balance.toLocaleString()}</div>
                  </div>
                  <Badge className={getStatusColor(wallet.status)}>
                    {getStatusText(wallet.status)}
                  </Badge>
                </div>

                {/* Actions */}
                {wallet.status === "error" && (
                  <div className="bg-loss/10 border border-loss/20 rounded-lg p-3">
                    <div className="text-sm text-loss">
                      Connection expired. Please reconnect your wallet.
                    </div>
                    <Button variant="outline" size="sm" className="mt-2 text-loss border-loss/20">
                      Reconnect
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};