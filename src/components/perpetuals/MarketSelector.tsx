import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MarketHeader } from "@/components/trading/MarketHeader";

const markets = [
  { symbol: "SOL-PERP", price: "253.14", change: "+2.45%", isPositive: true },
  { symbol: "BTC-PERP", price: "97,234", change: "-1.23%", isPositive: false },
  { symbol: "ETH-PERP", price: "3,456", change: "+0.87%", isPositive: true },
  { symbol: "DOGE-PERP", price: "0.45", change: "+5.67%", isPositive: true },
];

export const MarketSelector = () => {
  const [selectedMarket, setSelectedMarket] = useState(markets[0]);

  return (
    <div className="flex items-center space-x-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="text-lg font-medium">
            {selectedMarket.symbol}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="p-0 w-auto max-w-none bg-card border border-border" sideOffset={8}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
            <MarketHeader 
              onPairSelect={(pair) => {
                setSelectedMarket({
                  symbol: pair.symbol,
                  price: pair.price,
                  change: pair.change,
                  isPositive: pair.isPositive
                });
              }}
            />
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="text-2xl font-bold">${selectedMarket.price}</div>
      <div className={`text-lg ${selectedMarket.isPositive ? 'text-profit' : 'text-loss'}`}>
        {selectedMarket.change}
      </div>
    </div>
  );
};