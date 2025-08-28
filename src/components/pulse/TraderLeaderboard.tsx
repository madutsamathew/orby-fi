import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, Copy, Star } from "lucide-react";

interface Trader {
  address: string;
  displayName: string;
  avatar?: string;
  roi: number;
  winRate: number;
  totalTrades: number;
  followers: number;
  risk: "Low" | "Medium" | "High";
  isFollowing: boolean;
}

export const TraderLeaderboard = () => {
  const topTraders: Trader[] = [
    {
      address: "0x1234...5678",
      displayName: "CryptoWhale",
      roi: 247.8,
      winRate: 78,
      totalTrades: 156,
      followers: 2340,
      risk: "Medium",
      isFollowing: false
    },
    {
      address: "0x9abc...def0",
      displayName: "DeFiMaster",
      roi: 189.3,
      winRate: 82,
      totalTrades: 89,
      followers: 1890,
      risk: "Low",
      isFollowing: true
    },
    {
      address: "0x5555...7777",
      displayName: "MemeKing",
      roi: 156.7,
      winRate: 65,
      totalTrades: 234,
      followers: 892,
      risk: "High",
      isFollowing: false
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-profit/20 text-profit";
      case "Medium": return "bg-warning/20 text-warning";
      case "High": return "bg-loss/20 text-loss";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Star className="w-4 h-4" />
          Top Traders
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {topTraders.map((trader, index) => (
          <div key={trader.address} className="space-y-3 pb-3 border-b border-border/50 last:border-b-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">
                    {trader.displayName.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-sm">{trader.displayName}</div>
                  <div className="text-xs text-muted-foreground">{trader.address}</div>
                </div>
              </div>
              <Badge className={getRiskColor(trader.risk)}>
                {trader.risk}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <div className="text-muted-foreground">ROI</div>
                <div className="font-medium text-profit">+{trader.roi}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Win Rate</div>
                <div className="font-medium">{trader.winRate}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Trades</div>
                <div className="font-medium">{trader.totalTrades}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                size="sm" 
                variant={trader.isFollowing ? "secondary" : "outline"}
                className="flex-1 text-xs"
              >
                {trader.isFollowing ? "Following" : "Follow"}
              </Button>
              <Button size="sm" variant="default" className="px-3">
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
        
        <Button variant="ghost" className="w-full text-xs text-muted-foreground">
          View All Traders
        </Button>
      </CardContent>
    </Card>
  );
};