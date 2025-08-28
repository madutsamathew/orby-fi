import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpDown, 
  TrendingUp, 
  Coins, 
  ExternalLink,
  Clock,
  RotateCcw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ActivityItem {
  id: string;
  type: 'swap' | 'stake' | 'perp' | 'lp' | 'bridge';
  description: string;
  amount: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  txHash?: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "swap",
    description: "Swapped 2 SOL for 0.06 ETH",
    amount: "$320.45",
    timestamp: "2m ago",
    status: "completed",
    txHash: "0x1234..."
  },
  {
    id: "2",
    type: "stake",
    description: "Staked 50 USDC on Solana",
    amount: "$50.00",
    timestamp: "15m ago",
    status: "failed",
    txHash: "0x5678..."
  },
  {
    id: "3",
    type: "perp",
    description: "Opened 5x long on BTC Perp",
    amount: "$1,250.00",
    timestamp: "1h ago",
    status: "completed",
    txHash: "0x9abc..."
  },
  {
    id: "4",
    type: "bridge",
    description: "Bridged 100 USDC to Polygon",
    amount: "$100.00",
    timestamp: "2h ago",
    status: "pending",
    txHash: "0xdef0..."
  },
  {
    id: "5",
    type: "lp",
    description: "Added liquidity to SOL/USDC pool",
    amount: "$500.00",
    timestamp: "6h ago",
    status: "failed",
    txHash: "0x3456..."
  }
];

interface RecentActivityProps {
  selectedAccount?: string;
}

export const RecentActivity = ({ selectedAccount = "all" }: RecentActivityProps) => {
  const { toast } = useToast();

  const handleRetry = (activity: ActivityItem) => {
    toast({
      title: "Retrying Transaction",
      description: `Retrying ${activity.description}`,
    });
  };
  // Filter activities based on selected account
  const getFilteredActivities = () => {
    if (selectedAccount === "all") return mockActivities;
    // In a real app, you'd filter based on the account
    return mockActivities.filter((_, index) => index < 3); // Mock filtering
  };

  const filteredActivities = getFilteredActivities();

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'swap': return <ArrowUpDown className="w-4 h-4" />;
      case 'stake': return <Coins className="w-4 h-4" />;
      case 'perp': return <TrendingUp className="w-4 h-4" />;
      case 'lp': return <Coins className="w-4 h-4" />;
      case 'bridge': return <ArrowUpDown className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-profit/20 text-profit border-profit/20';
      case 'pending': return 'bg-warning/20 text-warning border-warning/20';
      case 'failed': return 'bg-loss/20 text-loss border-loss/20';
      default: return 'bg-muted/20 text-muted-foreground border-border';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <div 
                key={activity.id} 
                className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-accent">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {activity.description}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{activity.timestamp}</span>
                      {activity.txHash && (
                        <>
                          <span>•</span>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            {activity.txHash}
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">
                      {activity.amount}
                    </div>
                    <Badge className={getStatusColor(activity.status)}>
                      {activity.status}
                    </Badge>
                  </div>
                  {activity.status === 'failed' && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-warning/10 border-warning/30 text-warning hover:bg-warning hover:text-warning-foreground"
                      onClick={() => handleRetry(activity)}
                    >
                      <RotateCcw className="w-3 h-3 mr-1" />
                      Retry
                    </Button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No activities found for the selected account
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};