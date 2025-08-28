import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown, TrendingUp, Share, MessageCircle } from "lucide-react";

export const TradingChart = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1Y");
  
  const timeframes = ["1D", "1W", "1M", "1Y"];
  
  return (
    <Card className="h-full bg-card border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">₿</span>
              </div>
              <div>
                <h2 className="font-semibold text-foreground">WBTC / USDC</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>v3</span>
                  <span>0.3%</span>
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <MessageCircle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Price Info */}
        <div className="mt-4">
          <div className="text-2xl font-bold text-foreground">
            1 WBTC = 113,204.24 USDC ($113,125.00)
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="text-profit font-medium">▲ 77%</div>
          </div>
        </div>
      </div>
      
      {/* Chart Area */}
      <div className="flex-1 p-4">
        <div className="h-96 bg-gradient-card rounded-lg relative overflow-hidden">
          {/* Simulated Chart */}
          <svg className="w-full h-full" viewBox="0 0 800 400">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            
            {/* Chart Path */}
            <path
              d="M 50 300 Q 100 280 150 270 T 250 250 T 350 220 T 450 200 T 550 180 T 650 160 T 750 140"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              fill="none"
            />
            
            {/* Fill Area */}
            <path
              d="M 50 300 Q 100 280 150 270 T 250 250 T 350 220 T 450 200 T 550 180 T 650 160 T 750 140 L 750 400 L 50 400 Z"
              fill="url(#chartGradient)"
            />
            
            {/* Price Labels */}
            <g className="text-xs fill-muted-foreground">
              <text x="770" y="50">160,000.00</text>
              <text x="770" y="100">140,000.00</text>
              <text x="770" y="150">120,000.00</text>
              <text x="770" y="200">100,000.00</text>
              <text x="770" y="250">80,000.00</text>
              <text x="770" y="300">60,000.00</text>
              <text x="770" y="350">40,000.00</text>
            </g>
            
            {/* Time Labels */}
            <g className="text-xs fill-muted-foreground">
              <text x="50" y="390">Aug 2024</text>
              <text x="150" y="390">Oct 2024</text>
              <text x="300" y="390">2024</text>
              <text x="450" y="390">Feb 2025</text>
              <text x="600" y="390">Apr 2025</text>
              <text x="700" y="390">Jun 2025</text>
              <text x="750" y="390">Aug 19</text>
            </g>
          </svg>
        </div>
        
        {/* Chart Controls */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            {timeframes.map((timeframe) => (
              <Button
                key={timeframe}
                variant={selectedTimeframe === timeframe ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeframe(timeframe)}
                className="px-3 py-1 text-xs"
              >
                {timeframe}
              </Button>
            ))}
          </div>
          
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            Price
            <ChevronDown className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </Card>
  );
};