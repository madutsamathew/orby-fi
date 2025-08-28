import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, Wallet, BarChart3 } from "lucide-react";

interface TokenHolding {
  symbol: string;
  name: string;
  amount: number;
  value: number;
  price: number;
  change24h: number;
  chain: string;
}

interface WalletDistribution {
  walletName: string;
  amount: number;
  value: number;
  percentage: number;
  color: string;
}

interface TokenDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  token: TokenHolding | null;
}

export const TokenDetailModal = ({ open, onOpenChange, token }: TokenDetailModalProps) => {
  if (!token) return null;

  // Mock price chart data
  const generatePriceData = () => {
    const data = [];
    const basePrice = token.price;
    const volatility = 0.05; // 5% volatility
    
    for (let i = 0; i < 30; i++) {
      const change = (Math.random() - 0.5) * volatility;
      const price = basePrice * (1 + change + (token.change24h / 100) * (i / 30));
      data.push({
        time: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        price: price
      });
    }
    return data;
  };

  // Mock wallet distribution data
  const generateWalletDistribution = (): WalletDistribution[] => {
    const wallets = [
      { name: "MetaMask", color: "hsl(var(--primary))" },
      { name: "Hardware Wallet", color: "hsl(var(--success))" },
      { name: "Exchange Wallet", color: "hsl(var(--warning))" },
      { name: "Cold Storage", color: "hsl(var(--secondary))" }
    ];

    let remaining = token.amount;
    return wallets.map((wallet, index) => {
      const isLast = index === wallets.length - 1;
      const amount = isLast ? remaining : Math.random() * remaining * 0.6;
      remaining -= amount;
      
      return {
        walletName: wallet.name,
        amount,
        value: amount * token.price,
        percentage: (amount / token.amount) * 100,
        color: wallet.color
      };
    }).filter(w => w.amount > 0);
  };

  const priceData = generatePriceData();
  const walletDistribution = generateWalletDistribution();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-muted-foreground text-sm">{label}</p>
          <p className="text-foreground font-medium">
            ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">
                {token.symbol.slice(0, 2)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span>{token.name}</span>
                <Badge variant="secondary">{token.symbol}</Badge>
                <Badge variant="outline">{token.chain}</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>${token.price.toFixed(2)}</span>
                <div className={`flex items-center gap-1 ${token.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
                  {token.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {token.change24h >= 0 ? '+' : ''}{token.change24h}%
                </div>
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="chart" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chart" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Price Chart
            </TabsTrigger>
            <TabsTrigger value="distribution" className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Wallet Distribution
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chart" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">30-Day Price History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceData}>
                      <XAxis 
                        dataKey="time" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        domain={['dataMin - 5', 'dataMax + 5']}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4, fill: 'hsl(var(--primary))' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Total Holdings</div>
                  <div className="text-lg font-bold text-foreground">
                    {token.amount.toLocaleString()} {token.symbol}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Total Value</div>
                  <div className="text-lg font-bold text-foreground">
                    ${token.value.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">24h Change</div>
                  <div className={`text-lg font-bold ${token.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {token.change24h >= 0 ? '+' : ''}{token.change24h}%
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Distribution by Wallet</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={walletDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {walletDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          content={({ active, payload }: any) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
                                  <p className="text-foreground font-medium">{data.walletName}</p>
                                  <p className="text-muted-foreground text-sm">
                                    {data.amount.toLocaleString()} {token.symbol} (${data.value.toLocaleString()})
                                  </p>
                                  <p className="text-muted-foreground text-sm">
                                    {data.percentage.toFixed(1)}%
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Wallet Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {walletDistribution.map((wallet, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: wallet.color }}
                          />
                          <div>
                            <div className="font-medium text-foreground">{wallet.walletName}</div>
                            <div className="text-sm text-muted-foreground">
                              {wallet.amount.toLocaleString()} {token.symbol}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-foreground">
                            ${wallet.value.toLocaleString()}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {wallet.percentage.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};