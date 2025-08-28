import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, PieChart } from "lucide-react";

const PortfolioOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {/* Total Portfolio Value */}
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
  );
};

export default PortfolioOverview;