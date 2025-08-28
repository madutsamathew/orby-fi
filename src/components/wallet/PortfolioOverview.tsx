import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Wallet, DollarSign, PieChart, Filter } from "lucide-react";
import { AssetAllocationChart } from "@/components/portfolio/AssetAllocationChart";

import { PortfolioTabs } from "@/components/portfolio/PortfolioTabs";

const mockAccounts = [
  { id: "all", name: "All Accounts", type: "all" },
  { id: "metamask", name: "MetaMask", type: "wallet", address: "0x1234...5678" },
  { id: "phantom", name: "Phantom", type: "wallet", address: "9WzD...7KpL" },
  { id: "ledger", name: "Ledger", type: "hardware", address: "0xabcd...efgh" },
  { id: "coinbase", name: "Coinbase Wallet", type: "wallet", address: "0x9876...5432" },
];

export const PortfolioOverview = () => {
  const [selectedAccount, setSelectedAccount] = useState("all");
  
  const totalBalance = 87542.45;
  const change24h = 2.34;
  const changeValue = 1987.23;

  const assetData = [
    { name: "ETH", value: 45000, percentage: 51.4, color: "hsl(196 100% 50%)" },
    { name: "SOL", value: 25000, percentage: 28.6, color: "hsl(142 76% 36%)" },
    { name: "USDC", value: 12000, percentage: 13.7, color: "hsl(38 92% 50%)" },
    { name: "Other", value: 5542.45, percentage: 6.3, color: "hsl(222 14% 40%)" },
  ];

  return (
    <div className="space-y-6">

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Portfolio */}
        <Card className="p-6 bg-gradient-card border-border shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Portfolio</p>
              <p className="text-3xl font-bold text-foreground">$127,543.21</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-profit mr-1" />
                <span className="text-profit text-sm font-medium">+12.3%</span>
                <span className="text-muted-foreground text-sm ml-1">24h</span>
              </div>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        {/* Today's P&L */}
        <Card className="p-6 bg-gradient-card border-border shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Today's P&L</p>
              <p className="text-2xl font-bold text-profit">+$2,891.45</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-profit mr-1" />
                <span className="text-profit text-sm font-medium">+2.3%</span>
              </div>
            </div>
            <div className="p-3 bg-profit/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-profit" />
            </div>
          </div>
        </Card>

        {/* Active Positions */}
        <Card className="p-6 bg-gradient-card border-border shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Positions</p>
              <p className="text-2xl font-bold text-foreground">14</p>
              <div className="flex items-center mt-2">
                <span className="text-profit text-sm font-medium">8 profitable</span>
              </div>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <PieChart className="w-6 h-6 text-foreground" />
            </div>
          </div>
        </Card>

        {/* Biggest Winner */}
        <Card className="p-6 bg-gradient-card border-border shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Biggest Winner</p>
              <p className="text-lg font-bold text-foreground">DOGE</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-profit mr-1" />
                <span className="text-profit text-sm font-medium">+34.2%</span>
              </div>
            </div>
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-bold text-black">
              D
            </div>
          </div>
        </Card>
      </div>


      {/* Detailed Portfolio Tabs */}
      <PortfolioTabs selectedAccount={selectedAccount} />
    </div>
  );
};