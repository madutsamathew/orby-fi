import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { SwapInterface } from "./SwapInterface";
import { LimitOrderInterface } from "./LimitOrderInterface";
import { BuyInterface } from "./BuyInterface";
import { SellInterface } from "./SellInterface";

export const TradingTabs = () => {
  const [activeTab, setActiveTab] = useState("swap");
  const [showSwapSettings, setShowSwapSettings] = useState(false);
  const [showLimitSettings, setShowLimitSettings] = useState(false);
  const [showBuySettings, setShowBuySettings] = useState(false);
  const [showSellSettings, setShowSellSettings] = useState(false);

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Tabs Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
          <button
            onClick={() => setActiveTab("swap")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "swap"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
          >
            Swap
          </button>
          <button
            onClick={() => setActiveTab("limit")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "limit"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
          >
            Limit
          </button>
          <button
            onClick={() => setActiveTab("buy")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "buy"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setActiveTab("sell")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "sell"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
          >
            Sell
          </button>
          </div>
          
          {activeTab === "swap" && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowSwapSettings(!showSwapSettings)} 
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-4 h-4" />
            </Button>
          )}
          
          {activeTab === "limit" && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowLimitSettings(!showLimitSettings)} 
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-4 h-4" />
            </Button>
          )}
          
          {activeTab === "buy" && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowBuySettings(!showBuySettings)} 
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-4 h-4" />
            </Button>
          )}
          
          {activeTab === "sell" && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowSellSettings(!showSellSettings)} 
              className="text-muted-foreground hover:text-foreground"
            >
              <Settings className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-4">
        {activeTab === "swap" && <SwapInterface showSettings={showSwapSettings} onSettingsChange={setShowSwapSettings} />}
        {activeTab === "limit" && <LimitOrderInterface showSettings={showLimitSettings} onSettingsChange={setShowLimitSettings} />}
        {activeTab === "buy" && <BuyInterface showSettings={showBuySettings} onSettingsChange={setShowBuySettings} />}
        {activeTab === "sell" && <SellInterface showSettings={showSellSettings} onSettingsChange={setShowSellSettings} />}
      </div>
    </div>
  );
};