import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ShoppingCart, TrendingDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TokenDetailModal } from "./TokenDetailModal";

interface AssetData {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

interface TokenHolding {
  symbol: string;
  name: string;
  amount: number;
  value: number;
  price: number;
  change24h: number;
  chain: string;
}

interface AssetAllocationChartProps {
  data: AssetData[];
  totalValue: number;
  holdings: TokenHolding[];
}

export const AssetAllocationChart = ({ data, totalValue, holdings }: AssetAllocationChartProps) => {
  const { toast } = useToast();
  const [selectedToken, setSelectedToken] = useState<TokenHolding | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTokenClick = (token: TokenHolding) => {
    setSelectedToken(token);
    setIsModalOpen(true);
  };

  const handleBuy = (symbol: string) => {
    toast({
      title: "Buy Order Initiated",
      description: `Opening buy interface for ${symbol}`,
    });
  };

  const handleSell = (symbol: string) => {
    toast({
      title: "Sell Order Initiated", 
      description: `Opening sell interface for ${symbol}`,
    });
  };
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground font-medium">{data.name}</p>
          <p className="text-muted-foreground text-sm">
            ${data.value.toLocaleString()} ({data.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-col gap-2 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-foreground font-medium">{entry.value}</span>
            <span className="text-muted-foreground ml-auto">
              {entry.payload.percentage}%
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Asset Allocation</span>
          <span className="text-sm text-muted-foreground">
            Total: ${totalValue.toLocaleString()}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* Token Holdings Below Pie Chart */}
        <div className="mt-6 space-y-4">
          {holdings.map((holding) => (
            <div 
              key={holding.symbol}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => handleTokenClick(holding)}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">
                    {holding.symbol.slice(0, 2)}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {holding.amount.toLocaleString()} {holding.symbol}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {holding.name} • {holding.chain}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-medium text-foreground">
                    ${holding.value.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ${holding.price.toFixed(2)}
                  </div>
                  <div className={`text-xs ${holding.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {holding.change24h >= 0 ? '+' : ''}{holding.change24h}%
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-success/10 border-success/30 text-success hover:bg-success hover:text-success-foreground"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBuy(holding.symbol);
                    }}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Buy
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-destructive/10 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSell(holding.symbol);
                    }}
                  >
                    <Minus className="w-3 h-3 mr-1" />
                    Sell
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      
      <TokenDetailModal 
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        token={selectedToken}
      />
    </Card>
  );
};