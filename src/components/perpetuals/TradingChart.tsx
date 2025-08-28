import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface TradingChartProps {
  selectedPair?: {
    symbol: string;
    price: string;
    change: string;
    isPositive: boolean;
  };
}

export const TradingChart = ({ selectedPair }: TradingChartProps) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [activeTimeframe, setActiveTimeframe] = useState("1h");

  const defaultPair = {
    symbol: "SOL-PERP",
    price: "253.14",
    change: "+2.45%",
    isPositive: true
  };

  const pair = selectedPair || defaultPair;

  // Generate mock candlestick data points for SVG rendering
  const generateCandlestickData = () => {
    const data = [];
    let basePrice = parseFloat(pair.price.replace(/[,$]/g, ''));
    
    for (let i = 0; i < 50; i++) {
      const randomChange = (Math.random() - 0.5) * basePrice * 0.03;
      const open = basePrice;
      const close = basePrice + randomChange;
      const high = Math.max(open, close) + Math.random() * basePrice * 0.01;
      const low = Math.min(open, close) - Math.random() * basePrice * 0.01;
      
      data.push({
        x: i * 8, // 8px apart
        open,
        high,
        low,
        close,
        isGreen: close > open
      });

      basePrice = close;
    }
    
    return data;
  };

  const data = generateCandlestickData();
  const minPrice = Math.min(...data.map(d => d.low));
  const maxPrice = Math.max(...data.map(d => d.high));
  const priceRange = maxPrice - minPrice;

  // Normalize prices to fit in 300px height
  const normalizePrice = (price: number) => {
    return 300 - ((price - minPrice) / priceRange) * 280; // 20px padding
  };

  const timeframes = ["5m", "1h", "4h", "1D", "1W"];

  // Calculate OHLC values from current price
  const currentPrice = parseFloat(pair.price.replace(/[,$]/g, ''));
  const changePercent = parseFloat(pair.change.replace(/[%+-]/g, ''));
  const dailyChange = currentPrice * (changePercent / 100);
  
  const ohlc = {
    open: (currentPrice - dailyChange).toFixed(2),
    high: (currentPrice + Math.abs(dailyChange) * 0.5).toFixed(2),
    low: (currentPrice - Math.abs(dailyChange) * 0.8).toFixed(2),
    close: currentPrice.toFixed(2)
  };

  return (
    <Card className="p-4 overflow-hidden">
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">{pair.symbol}</h3>
            <span className="text-sm text-muted-foreground">1h • Hyperliquid</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-muted-foreground">O <span className="text-foreground">{ohlc.open}</span></span>
            <span className="text-muted-foreground">H <span className="text-green-500">{ohlc.high}</span></span>
            <span className="text-muted-foreground">L <span className="text-red-500">{ohlc.low}</span></span>
            <span className="text-muted-foreground">C <span className="text-foreground">{ohlc.close}</span></span>
            <span className={`${pair.isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {pair.change}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {timeframes.map((tf) => (
            <Button
              key={tf}
              variant={activeTimeframe === tf ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTimeframe(tf)}
              className="h-8 px-3 text-xs"
            >
              {tf}
            </Button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full h-[400px] bg-card rounded-lg border border-border relative overflow-hidden">
        {/* Price Grid Lines */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Candlestick Chart */}
        <svg className="absolute inset-0 w-full h-full" style={{ padding: '20px' }}>
          {data.map((candle, index) => {
            const bodyTop = normalizePrice(Math.max(candle.open, candle.close));
            const bodyBottom = normalizePrice(Math.min(candle.open, candle.close));
            const bodyHeight = Math.max(1, bodyBottom - bodyTop);
            
            return (
              <g key={index}>
                {/* Wick */}
                <line
                  x1={candle.x + 3}
                  y1={normalizePrice(candle.high)}
                  x2={candle.x + 3}
                  y2={normalizePrice(candle.low)}
                  stroke={candle.isGreen ? "#22c55e" : "#ef4444"}
                  strokeWidth="1"
                />
                {/* Body */}
                <rect
                  x={candle.x}
                  y={bodyTop}
                  width="6"
                  height={bodyHeight}
                  fill={candle.isGreen ? "#22c55e" : "#ef4444"}
                  stroke={candle.isGreen ? "#22c55e" : "#ef4444"}
                />
              </g>
            );
          })}
        </svg>

        {/* Current Price Line */}
        <div 
          className="absolute left-0 right-0 border-t border-primary z-10"
          style={{ top: `${normalizePrice(currentPrice) + 20}px` }}
        >
          <span className="absolute right-2 -top-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
            {currentPrice.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Volume Section */}
      <div className="mt-4">
        <div className="text-sm text-muted-foreground mb-2">
          Volume <span className="text-red-500">22.02</span>
        </div>
        <div className="flex items-end gap-1 h-12">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className={`w-2 ${Math.random() > 0.5 ? 'bg-green-500' : 'bg-red-500'} opacity-60`}
              style={{ height: `${Math.random() * 100}%` }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};