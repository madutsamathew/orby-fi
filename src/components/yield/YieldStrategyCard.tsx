import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Info, Shield, TrendingUp } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

interface YieldStrategyCardProps {
  strategy: {
    id: string;
    protocol: string;
    asset: string;
    apy: string;
    tvl: string;
    risk: string;
    type: string;
    icon: string;
    description: string;
    features: string[];
  };
  hasActivePosition?: boolean;
  onDeposit: () => void;
  onWithdraw?: () => void;
}

export const YieldStrategyCard = ({ strategy, hasActivePosition, onDeposit, onWithdraw }: YieldStrategyCardProps) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-success/20 text-success";
      case "Medium": return "bg-warning/20 text-warning";
      case "High": return "bg-destructive/20 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="bg-card border-border hover:border-primary/50 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="text-3xl">{strategy.icon}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {strategy.asset}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="w-5 h-5 text-success" />
                    <span className="text-xl font-bold text-success">{strategy.apy}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {strategy.type}
                  </Badge>
                  <Badge className={`text-xs ${getRiskColor(strategy.risk)}`}>
                    {strategy.risk} Risk
                  </Badge>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground mb-2">
                <span className="font-medium text-foreground">via {strategy.protocol}</span>
                <span className="mx-2">•</span>
                <span>TVL: {strategy.tvl}</span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">
                {strategy.description}
              </p>
              
              <div className="flex flex-wrap gap-2 justify-start">
                {strategy.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Info className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View strategy details</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <div className="flex space-x-2">
              {hasActivePosition && onWithdraw && (
                <Button 
                  onClick={onWithdraw} 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Withdraw
                </Button>
              )}
              <Button onClick={onDeposit} className="bg-gradient-primary hover:opacity-90">
                {hasActivePosition ? "Add More" : "Deposit"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};