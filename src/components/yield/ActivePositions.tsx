import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

const positions = [
  {
    id: "1",
    protocol: "MarginFi",
    asset: "USDC",
    deposited: "5,000.00",
    earned: "61.50",
    apy: "12.3%",
    status: "Active"
  },
  {
    id: "2",
    protocol: "Lido",
    asset: "SOL",
    deposited: "250.00",
    earned: "18.75",
    apy: "7.2%",
    status: "Active"
  },
  {
    id: "3",
    protocol: "JupiterLM",
    asset: "SOL-USDC",
    deposited: "10,000.00",
    earned: "234.50",
    apy: "23.4%",
    status: "Active"
  }
];

export const ActivePositions = () => {
  return (
    <Card className="bg-gradient-card border-border h-fit">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center space-x-2">
          <TrendingUp className="w-5 h-5" />
          <span>Active Positions</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {positions.map((position) => (
          <div key={position.id} className="p-4 bg-muted/50 rounded-lg border border-border">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-foreground">{position.protocol}</h4>
                <p className="text-sm text-muted-foreground">{position.asset}</p>
              </div>
              <Badge className="bg-success/20 text-success">
                {position.apy}
              </Badge>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Deposited:</span>
                <span className="text-foreground font-medium">${position.deposited}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Earned:</span>
                <span className="text-success font-medium">+${position.earned}</span>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-3">
              <Button variant="outline" size="sm" className="flex-1">
                <ArrowDownRight className="w-3 h-3 mr-1" />
                Withdraw
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                Add
              </Button>
            </div>
          </div>
        ))}
        
        <Button variant="ghost" className="w-full text-primary hover:text-primary/80">
          View All Positions
        </Button>
      </CardContent>
    </Card>
  );
};