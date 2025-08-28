import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const categories = [
  "All Coins",
  "Perps", 
  "Spot",
  "Trending",
  "Majors",
  "AI",
  "Defi",
  "Gaming",
  "Layer 1",
  "Layer 2",
  "Meme"
];

// Mock market data for different categories
const marketData: Record<string, any[]> = {
  "All Coins": [
    { symbol: "ETH-USD", leverage: "25x", price: "4,283.6", change: "-17.8 / -0.41%", isPositive: false, funding: "0.0100%", volume: "$5,682,563,725", openInterest: "$4,644,888,952" },
    { symbol: "BTC-USD", leverage: "40x", price: "112,875", change: "-834 / -0.73%", isPositive: false, funding: "0.0100%", volume: "$3,624,972,019", openInterest: "$2,924,866,286" },
    { symbol: "SOL-USD", leverage: "20x", price: "183.15", change: "-3.90 / -2.09%", isPositive: false, funding: "0.0100%", volume: "$964,376,619", openInterest: "$884,701,905" },
    { symbol: "HYPE-USD", leverage: "10x", price: "41.888", change: "-0.481 / -1.14%", isPositive: false, funding: "0.0933%", volume: "$461,712,089", openInterest: "$1,228,504,594" },
  ],
  "Perps": [
    { symbol: "ETH-USD", leverage: "25x", price: "4,283.6", change: "-17.8 / -0.41%", isPositive: false, funding: "0.0100%", volume: "$5,682,819,331", openInterest: "$4,646,476,095" },
    { symbol: "BTC-USD", leverage: "40x", price: "112,878", change: "-831 / -0.73%", isPositive: false, funding: "0.0100%", volume: "$3,625,084,612", openInterest: "$2,924,896,940" },
    { symbol: "SOL-USD", leverage: "20x", price: "183.15", change: "-3.91 / -2.09%", isPositive: false, funding: "0.0100%", volume: "$964,378,633", openInterest: "$884,850,832" },
    { symbol: "HYPE-USD", leverage: "10x", price: "41.883", change: "-0.486 / -1.15%", isPositive: false, funding: "0.0931%", volume: "$461,714,318", openInterest: "$1,228,594,520" },
  ],
  "Spot": [
    { symbol: "BTC/USDC", type: "SPOT", price: "112,807", change: "-867 / -0.76%", isPositive: false, volume: "$404,107,272", marketCap: "--" },
    { symbol: "ETH/USDC", type: "SPOT", price: "4,283.4", change: "-19.6 / -0.46%", isPositive: false, volume: "$313,731,673", marketCap: "--" },
    { symbol: "HYPE/USDC", type: "SPOT", price: "41.829", change: "-0.508 / -1.20%", isPositive: false, volume: "$122,830,156", marketCap: "14,064,224,742 USDC" },
    { symbol: "SOL/USDC", type: "SPOT", price: "183.11", change: "-3.98 / -2.12%", isPositive: false, volume: "$22,836,978", marketCap: "--" },
  ],
  "Trending": [
    { symbol: "HYPE-USD", leverage: "10x", price: "41.888", change: "-0.481 / -1.14%", isPositive: false, funding: "0.0933%", volume: "$461,712,089", openInterest: "$1,228,504,594" },
    { symbol: "SOL-USD", leverage: "20x", price: "183.15", change: "-3.90 / -2.09%", isPositive: false, funding: "0.0100%", volume: "$964,376,619", openInterest: "$884,701,905" },
    { symbol: "ETH-USD", leverage: "25x", price: "4,283.6", change: "-17.8 / -0.41%", isPositive: false, funding: "0.0100%", volume: "$5,682,563,725", openInterest: "$4,644,888,952" },
  ],
  "Majors": [
    { symbol: "BTC-USD", leverage: "40x", price: "112,878", change: "-831 / -0.73%", isPositive: false, funding: "0.0100%", volume: "$3,625,084,612", openInterest: "$2,924,896,940" },
    { symbol: "ETH-USD", leverage: "25x", price: "4,283.6", change: "-17.8 / -0.41%", isPositive: false, funding: "0.0100%", volume: "$5,682,819,331", openInterest: "$4,646,476,095" },
    { symbol: "SOL-USD", leverage: "20x", price: "183.15", change: "-3.91 / -2.09%", isPositive: false, funding: "0.0100%", volume: "$964,378,633", openInterest: "$884,850,832" },
    { symbol: "AVAX-USD", leverage: "10x", price: "22.907", change: "-0.429 / -1.84%", isPositive: false, funding: "0.0100%", volume: "$13,658,845", openInterest: "$43,257,990" },
  ],
  "Meme": [
    { symbol: "FARTCOIN-USD", leverage: "10x", price: "0.87878", change: "-0.02994 / -3.29%", isPositive: false, funding: "0.0100%", volume: "$68,098,493", openInterest: "$233,736,754" },
    { symbol: "DOGE-USD", leverage: "10x", price: "0.21724", change: "-0.00572 / -2.57%", isPositive: false, funding: "0.0100%", volume: "$25,323,214", openInterest: "$122,803,235" },
    { symbol: "PENGU-USD", leverage: "5x", price: "0.031006", change: "-0.001030 / -3.22%", isPositive: false, funding: "0.0100%", volume: "$19,941,829", openInterest: "$53,702,088" },
  ]
};

interface MarketHeaderProps {
  onPairSelect?: (pair: { symbol: string; price: string; change: string; isPositive: boolean }) => void;
  onCategoryChange?: (category: string) => void;
}

export const MarketHeader = ({ onPairSelect, onCategoryChange }: MarketHeaderProps) => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("Spot");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handlePairSelect = (pair: any) => {
    setOpenDropdown(null);
    if (onPairSelect) {
      onPairSelect({
        symbol: pair.symbol,
        price: pair.price,
        change: pair.change,
        isPositive: pair.isPositive
      });
    }
  };

  const renderMarketDropdown = (category: string) => {
    const data = marketData[category] || [];
    const isSpot = category === "Spot";
    
    return (
      <div className="w-[800px] bg-popover border border-border rounded-lg shadow-lg">
        <div className="p-4">
          <div className="grid grid-cols-6 gap-4 text-xs font-medium text-muted-foreground mb-3 border-b border-border pb-2">
            <div>Symbol</div>
            <div>Last Price</div>
            <div>24hr Change</div>
            <div>{isSpot ? "Volume" : "8hr Funding"}</div>
            <div>{isSpot ? "Market Cap" : "Volume"}</div>
            <div>{isSpot ? "" : "Open Interest"}</div>
          </div>
          
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {data.map((item, index) => (
              <div
                key={index}
                onClick={() => handlePairSelect(item)}
                className="grid grid-cols-6 gap-4 py-2 px-2 hover:bg-accent/50 rounded cursor-pointer text-sm"
              >
                <div className="flex items-center gap-2">
                  <Star className="w-3 h-3 text-muted-foreground" />
                  <span className="font-medium">{item.symbol}</span>
                  {item.leverage && (
                    <span className="bg-accent text-accent-foreground px-1.5 py-0.5 rounded text-xs">
                      {item.leverage}
                    </span>
                  )}
                  {item.type && (
                    <span className="bg-accent text-accent-foreground px-1.5 py-0.5 rounded text-xs">
                      {item.type}
                    </span>
                  )}
                </div>
                <div>{item.price}</div>
                <div className={item.isPositive ? "text-green-500" : "text-red-500"}>
                  {item.change}
                </div>
                <div className="text-xs">{isSpot ? item.volume : item.funding}</div>
                <div className="text-xs">{isSpot ? (item.marketCap || "--") : item.volume}</div>
                {!isSpot && <div className="text-xs">{item.openInterest}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        {/* Search and Filter Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50 border-border/50 h-12 text-base"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={selectedFilter === "Strict" ? "secondary" : "outline"}
              onClick={() => setSelectedFilter("Strict")}
              className="px-6 py-2 h-10"
            >
              Strict
            </Button>
            <Button
              variant={selectedFilter === "All" ? "default" : "outline"}
              onClick={() => setSelectedFilter("All")}
              className="px-6 py-2 h-10 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              All
            </Button>
          </div>
        </div>

        {/* Categories Row */}
        <div className="flex gap-1 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Popover
              key={category}
              open={openDropdown === category}
              onOpenChange={(open) => setOpenDropdown(open ? category : null)}
            >
              <PopoverTrigger asChild>
                <button
                  className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors flex items-center gap-1 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  }`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setOpenDropdown(openDropdown === category ? null : category);
                    if (onCategoryChange) {
                      onCategoryChange(category);
                    }
                  }}
                >
                  {category}
                  {category === "Spot" && " 💎"}
                  <ChevronDown className="w-3 h-3" />
                </button>
              </PopoverTrigger>
              <PopoverContent 
                className="p-0 border-0 shadow-none bg-transparent"
                align="start"
                sideOffset={5}
              >
                {renderMarketDropdown(category)}
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </div>
    </div>
  );
};