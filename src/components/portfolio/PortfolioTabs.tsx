import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Wallet, 
  TrendingUp, 
  Layers, 
  ExternalLink,
  Info,
  AlertTriangle,
  Minus,
  Plus
} from "lucide-react";
import { RecentActivity } from "@/components/portfolio/RecentActivity";
import { AssetAllocationChart } from "@/components/portfolio/AssetAllocationChart";
import { useToast } from "@/hooks/use-toast";

interface TokenHolding {
  symbol: string;
  name: string;
  amount: number;
  value: number;
  price: number;
  change24h: number;
  chain: string;
}

interface Position {
  id: string;
  protocol: string;
  type: 'LP' | 'Lending' | 'Perp' | 'Staking';
  pair?: string;
  amount: number;
  value: number;
  apy?: number;
  pnl?: number;
  status: 'active' | 'closed';
}

const mockHoldings: TokenHolding[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    amount: 12.5,
    value: 45000,
    price: 3600,
    change24h: 2.3,
    chain: "Ethereum"
  },
  {
    symbol: "SOL",
    name: "Solana",
    amount: 250,
    value: 25000,
    price: 100,
    change24h: -1.2,
    chain: "Solana"
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    amount: 12000,
    value: 12000,
    price: 1.00,
    change24h: 0.0,
    chain: "Multiple"
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    amount: 0.15,
    value: 5542.45,
    price: 36949.67,
    change24h: 1.8,
    chain: "Bitcoin"
  }
];

const mockPositions: Position[] = [
  {
    id: "1",
    protocol: "Uniswap V3",
    type: "LP",
    pair: "ETH/USDC",
    amount: 5000,
    value: 5125.50,
    apy: 8.5,
    pnl: 125.50,
    status: "active"
  },
  {
    id: "2",
    protocol: "Aave",
    type: "Lending",
    amount: 10000,
    value: 10250.00,
    apy: 12.3,
    pnl: 250.00,
    status: "active"
  },
  {
    id: "3",
    protocol: "dYdX",
    type: "Perp",
    pair: "BTC-USD",
    amount: 2500,
    value: 2650.75,
    pnl: 150.75,
    status: "active"
  },
  {
    id: "4",
    protocol: "Lido",
    type: "Staking",
    amount: 8000,
    value: 8320.00,
    apy: 4.2,
    pnl: 320.00,
    status: "active"
  }
];

interface PortfolioTabsProps {
  selectedAccount?: string;
}

export const PortfolioTabs = ({ selectedAccount = "all" }: PortfolioTabsProps) => {
  const { toast } = useToast();

  const handleWithdraw = (protocol: string, type: string) => {
    toast({
      title: "Withdraw Initiated",
      description: `Opening withdraw interface for ${protocol} ${type} position`,
    });
  };

  const handleAddMore = (protocol: string, type: string) => {
    toast({
      title: "Add More Initiated",
      description: `Opening deposit interface for ${protocol} ${type} position`,
    });
  };
  // Filter data based on selected account
  const getFilteredHoldings = () => {
    if (selectedAccount === "all") return mockHoldings;
    // In a real app, you'd filter based on the account
    return mockHoldings.filter((_, index) => index < 2); // Mock filtering
  };

  const getFilteredPositions = () => {
    if (selectedAccount === "all") return mockPositions;
    // In a real app, you'd filter based on the account
    return mockPositions.filter((_, index) => index < 2); // Mock filtering
  };

  const filteredHoldings = getFilteredHoldings();
  const filteredPositions = getFilteredPositions();
  
  const assetData = [
    { name: "ETH", value: 45000, percentage: 51.4, color: "hsl(196 100% 50%)" },
    { name: "SOL", value: 25000, percentage: 28.6, color: "hsl(142 76% 36%)" },
    { name: "USDC", value: 12000, percentage: 13.7, color: "hsl(38 92% 50%)" },
    { name: "Other", value: 5542.45, percentage: 6.3, color: "hsl(222 14% 40%)" },
  ];
  
  const totalBalance = filteredHoldings.reduce((sum, holding) => sum + holding.value, 0);

  return (
    <Tabs defaultValue="holdings" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="holdings" className="flex items-center gap-2">
          <Wallet className="w-4 h-4" />
          Holdings
        </TabsTrigger>
        <TabsTrigger value="positions" className="flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Positions
        </TabsTrigger>
        <TabsTrigger value="activity" className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Activity
        </TabsTrigger>
      </TabsList>

      <TabsContent value="holdings" className="space-y-4">
        {/* Asset Allocation Chart with Token Holdings */}
        <AssetAllocationChart data={assetData} totalValue={totalBalance} holdings={filteredHoldings} />
      </TabsContent>

      <TabsContent value="positions" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Active Positions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPositions.map((position) => (
                <div 
                  key={position.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-accent">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        {position.protocol}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {position.type} {position.pair && `• ${position.pair}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-medium text-foreground">
                        ${position.value.toLocaleString()}
                      </div>
                      {position.apy && (
                        <div className="text-sm text-muted-foreground">
                          APY: {position.apy}%
                        </div>
                      )}
                      {position.pnl && (
                        <div className={`text-xs ${position.pnl >= 0 ? 'text-profit' : 'text-loss'}`}>
                          PnL: {position.pnl >= 0 ? '+' : ''}${position.pnl.toFixed(2)}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-destructive/10 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => handleWithdraw(position.protocol, position.type)}
                      >
                        <Minus className="w-3 h-3 mr-1" />
                        Withdraw
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-success/10 border-success/30 text-success hover:bg-success hover:text-success-foreground"
                        onClick={() => handleAddMore(position.protocol, position.type)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add More
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="activity" className="space-y-4">
        <RecentActivity selectedAccount={selectedAccount} />
      </TabsContent>
    </Tabs>
  );
};