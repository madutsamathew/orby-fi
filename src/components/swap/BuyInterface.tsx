import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Settings, DollarSign } from "lucide-react";
import { TokenSelector } from "./TokenSelector";

interface Token {
  symbol: string;
  name: string;
  logo: string;
  network: string;
  networkLogo: string;
  price?: number;
}

interface BuyInterfaceProps {
  showSettings?: boolean;
  onSettingsChange?: (show: boolean) => void;
}

const POPULAR_TOKENS: Token[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    logo: "⟠",
    network: "Ethereum",
    networkLogo: "⟠"
  },
  {
    symbol: "SOL",
    name: "Solana",
    logo: "◎",
    network: "Solana",
    networkLogo: "◎"
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    logo: "₿",
    network: "Bitcoin",
    networkLogo: "₿"
  }
];

export const BuyInterface = ({ showSettings: externalShowSettings, onSettingsChange }: BuyInterfaceProps = {}) => {
  const [selectedToken, setSelectedToken] = useState<Token>(POPULAR_TOKENS[0]);
  const [usdAmount, setUsdAmount] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");
  const [internalShowSettings, setInternalShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const showSettings = externalShowSettings ?? internalShowSettings;

  const handleUsdAmountChange = (value: string) => {
    setUsdAmount(value);
    // Simulate token calculation based on market price
    if (value && !isNaN(Number(value))) {
      const mockPrice = 2450; // Example ETH price
      const calculatedTokens = (Number(value) / mockPrice).toFixed(6);
      setTokenAmount(calculatedTokens);
    } else {
      setTokenAmount("");
    }
  };

  const handleBuy = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  const isBuyDisabled = !usdAmount || Number(usdAmount) <= 0;

  return (
    <div className="space-y-4">{showSettings && (
        <div className="bg-muted rounded-lg p-3">
          <div className="text-sm text-muted-foreground">Buy settings panel coming soon...</div>
        </div>
      )}

        {/* Spend Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Spend</span>
            <span className="text-muted-foreground">Available: $0.00</span>
          </div>
          
          <div className="bg-input rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">USD</span>
              </div>
              <div className="text-right">
                <Input 
                  type="number" 
                  placeholder="0.00" 
                  value={usdAmount} 
                  onChange={(e) => handleUsdAmountChange(e.target.value)} 
                  className="text-right text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Receive Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Receive</span>
            <span className="text-muted-foreground">Price: $2,450.00</span>
          </div>
          
          <div className="bg-input rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <TokenSelector 
                selectedToken={selectedToken} 
                onTokenSelect={setSelectedToken} 
                availableTokens={POPULAR_TOKENS} 
              />
              <div className="text-right">
                <span className="text-lg font-semibold text-foreground">
                  {tokenAmount || "0.0"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {["$50", "$100", "$250", "$500"].map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => handleUsdAmountChange(amount.replace("$", ""))}
              className="text-xs"
            >
              {amount}
            </Button>
          ))}
        </div>

        {/* Fee Information */}
        {usdAmount && (
          <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Network Fee</span>
              <span className="text-foreground">~$2.50</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-muted-foreground">Processing Fee</span>
              <span className="text-foreground">1.5%</span>
            </div>
          </div>
        )}

        <Separator />

        {/* Buy Button */}
        <Button 
          onClick={handleBuy} 
          disabled={isBuyDisabled || isLoading} 
          className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold py-3"
        >
          {isLoading ? "Processing..." : `Buy ${selectedToken.symbol}`}
        </Button>

        {/* Disclaimer */}
        <div className="text-xs text-muted-foreground text-center">
          Powered by secure payment processors. Instant delivery to your wallet.
        </div>
    </div>
  );
};