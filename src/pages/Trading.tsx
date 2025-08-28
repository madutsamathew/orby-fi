import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import { TradingChart } from "@/components/perpetuals/TradingChart";
import { TradingTabs } from "@/components/swap/TradingTabs";
import { MarketSelector } from "@/components/perpetuals/MarketSelector";
import { OrderEntry } from "@/components/perpetuals/OrderEntry";
import { PositionsPanel } from "@/components/perpetuals/PositionsPanel";
import { OrderBook } from "@/components/perpetuals/OrderBook";
import { TradingStats } from "@/components/perpetuals/TradingStats";
import { MarketHeader } from "@/components/trading/MarketHeader";
import { Button } from "@/components/ui/button";

const Trading = () => {
  const [activeMode, setActiveMode] = useState<"spot" | "perps">("spot");
  const [selectedPair, setSelectedPair] = useState({
    symbol: "SOL-PERP",
    price: "253.14",
    change: "+2.45%",
    isPositive: true
  });

  const handlePairSelect = (pair: { symbol: string; price: string; change: string; isPositive: boolean }) => {
    setSelectedPair(pair);
  };

  const handleCategoryChange = (category: string) => {
    // Switch to perps mode for categories that show perpetual contracts
    if (category === "Perps" || category === "All Coins" || category === "Trending" || category === "Majors" || category === "AI" || category === "Defi" || category === "Gaming" || category === "Layer 1" || category === "Layer 2" || category === "Meme") {
      setActiveMode("perps");
    } else if (category === "Spot") {
      setActiveMode("spot");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <MarketHeader onPairSelect={handlePairSelect} onCategoryChange={handleCategoryChange} />
      
      {activeMode === "spot" ? (
        // Spot Trading Layout
        <div className="flex h-[calc(100vh-128px)]">
          {/* Chart Section - Left Side */}
          <div className="flex-1 p-6">
            <TradingChart selectedPair={selectedPair} />
          </div>
          
          {/* Trading Interface - Right Side */}
          <div className="w-96 border-l border-border bg-card">
            <TradingTabs />
          </div>
        </div>
      ) : (
        // Perpetuals Layout - Matching /perpetuals page
        <div className="min-h-screen bg-background text-foreground">
          {/* Header with market selector and stats */}
          <div className="border-b border-border bg-card">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <MarketSelector />
                <TradingStats />
              </div>
            </div>
          </div>

          {/* Main trading interface */}
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-140px)]">
              {/* Chart - takes up most space */}
              <div className="lg:col-span-8 space-y-4">
                <TradingChart selectedPair={selectedPair} />
                <PositionsPanel />
              </div>

              {/* Right sidebar with order book and order entry */}
              <div className="lg:col-span-4 space-y-4">
                <OrderBook />
                <OrderEntry />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trading;