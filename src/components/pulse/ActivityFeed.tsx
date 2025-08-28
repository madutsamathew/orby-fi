import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Activity, ArrowUpRight, ArrowDownRight, Copy } from "lucide-react";

interface TradeActivity {
  id: string;
  trader: string;
  traderAddress: string;
  action: "buy" | "sell";
  token: string;
  amount: string;
  value: string;
  time: string;
  profit?: number;
}

export const ActivityFeed = () => {
  const activities: TradeActivity[] = [
    {
      id: "1",
      trader: "CryptoWhale",
      traderAddress: "0x1234...5678",
      action: "buy",
      token: "PEPE",
      amount: "1.2M",
      value: "$5,400",
      time: "1m",
      profit: 23.5
    },
    {
      id: "2",
      trader: "DeFiMaster",
      traderAddress: "0x9abc...def0",
      action: "sell",
      token: "SOL",
      amount: "50",
      value: "$12,650",
      time: "3m",
      profit: 156.7
    },
    {
      id: "3",
      trader: "MemeKing",
      traderAddress: "0x5555...7777",
      action: "buy",
      token: "DOGE",
      amount: "10K",
      value: "$4,500",
      time: "5m"
    },
    {
      id: "4",
      trader: "TokenHunter",
      traderAddress: "0xaaaa...bbbb",
      action: "sell",
      token: "SHIB",
      amount: "5M",
      value: "$1,200",
      time: "7m",
      profit: -12.3
    }
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Live Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="space-y-2 pb-3 border-b border-border/50 last:border-b-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6">
                  <AvatarFallback className="text-xs">
                    {activity.trader.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-xs font-medium">{activity.trader}</div>
                  <div className="text-xs text-muted-foreground">{activity.traderAddress}</div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">{activity.time}</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge 
                  variant={activity.action === "buy" ? "default" : "secondary"}
                  className={`text-xs ${
                    activity.action === "buy" 
                      ? "bg-profit text-profit-foreground" 
                      : "bg-loss text-destructive-foreground"
                  }`}
                >
                  {activity.action === "buy" ? (
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 mr-1" />
                  )}
                  {activity.action.toUpperCase()}
                </Badge>
                <span className="text-xs font-medium">${activity.token}</span>
              </div>
              
              <button className="text-xs text-muted-foreground hover:text-foreground">
                <Copy className="w-3 h-3" />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="text-muted-foreground">Amount: </span>
                <span className="font-medium">{activity.amount}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Value: </span>
                <span className="font-medium">{activity.value}</span>
              </div>
            </div>

            {activity.profit && (
              <div className="text-xs">
                <span className="text-muted-foreground">P&L: </span>
                <span className={activity.profit >= 0 ? "text-profit" : "text-loss"}>
                  {activity.profit >= 0 ? "+" : ""}{activity.profit}%
                </span>
              </div>
            )}
          </div>
        ))}
        
        <div className="text-center">
          <button className="text-xs text-muted-foreground hover:text-foreground">
            View All Activity
          </button>
        </div>
      </CardContent>
    </Card>
  );
};