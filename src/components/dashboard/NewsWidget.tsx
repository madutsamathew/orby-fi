import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock } from "lucide-react";

const newsItems = [
  {
    title: "Bitcoin ETF sees $2.1B inflow this week",
    summary: "Institutional adoption continues to drive Bitcoin demand higher...",
    time: "2h ago",
    category: "BTC",
    isPositive: true
  },
  {
    title: "Solana memecoin surge drives DEX volume",
    summary: "SOL-based memecoins account for 40% of daily DEX trading...",
    time: "4h ago", 
    category: "SOL",
    isPositive: true
  },
  {
    title: "Fed signals potential rate cuts",
    summary: "Markets rally on dovish Federal Reserve commentary...",
    time: "6h ago",
    category: "MACRO",
    isPositive: true
  },
  {
    title: "Ethereum gas fees drop to yearly lows",
    summary: "Layer 2 adoption and network optimization reduce costs...",
    time: "8h ago",
    category: "ETH", 
    isPositive: true
  }
];

const NewsWidget = () => {
  return (
    <Card className="bg-gradient-card border-border shadow-card">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Market News</h3>
          <ExternalLink className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-foreground" />
        </div>
        
        <div className="space-y-4">
          {newsItems.map((item, index) => (
            <div 
              key={index} 
              className="p-3 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <Badge 
                  variant="outline" 
                  className={`text-xs ${item.isPositive ? 'border-profit text-profit' : 'border-loss text-loss'}`}
                >
                  {item.category}
                </Badge>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {item.time}
                </div>
              </div>
              
              <h4 className="font-medium text-sm text-foreground mb-1 line-clamp-2">
                {item.title}
              </h4>
              
              <p className="text-xs text-muted-foreground line-clamp-2">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button className="text-sm text-primary hover:text-primary/80 font-medium">
            View All News
          </button>
        </div>
      </div>
    </Card>
  );
};

export default NewsWidget;