import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Settings, Clock } from "lucide-react";
import { TokenSelector } from "./TokenSelector";

interface Token {
  symbol: string;
  name: string;
  logo: string;
  network: string;
  networkLogo: string;
  price?: number;
}

interface LimitOrderInterfaceProps {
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
    symbol: "USDC",
    name: "USD Coin",
    logo: "💎",
    network: "Ethereum",
    networkLogo: "⟠"
  }
];

export const LimitOrderInterface = ({ showSettings: externalShowSettings, onSettingsChange }: LimitOrderInterfaceProps = {}) => {
  const [fromToken, setFromToken] = useState<Token>(POPULAR_TOKENS[0]);
  const [toToken, setToToken] = useState<Token>(POPULAR_TOKENS[1]);
  const [fromAmount, setFromAmount] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [internalShowSettings, setInternalShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const showSettings = externalShowSettings ?? internalShowSettings;

  const handleCreateOrder = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  const isOrderDisabled = !fromAmount || !limitPrice || Number(fromAmount) <= 0 || Number(limitPrice) <= 0;

  return (
    <div className="space-y-4">{showSettings && (
        <div className="bg-muted rounded-lg p-3">
          <div className="text-sm text-muted-foreground">Limit order settings panel coming soon...</div>
        </div>
      )}

        {/* Sell Token Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Sell</span>
            <span className="text-muted-foreground">Balance: 0.0</span>
          </div>
          
          <div className="bg-input rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <TokenSelector 
                selectedToken={fromToken} 
                onTokenSelect={setFromToken} 
                availableTokens={POPULAR_TOKENS} 
              />
              <div className="text-right">
                <Input 
                  type="number" 
                  placeholder="0.0" 
                  value={fromAmount} 
                  onChange={(e) => setFromAmount(e.target.value)} 
                  className="text-right text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Limit Price Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Limit Price</span>
            <span className="text-muted-foreground">Market: $2,450.00</span>
          </div>
          
          <div className="bg-input rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{toToken.symbol}</span>
              <div className="text-right">
                <Input 
                  type="number" 
                  placeholder="0.0" 
                  value={limitPrice} 
                  onChange={(e) => setLimitPrice(e.target.value)} 
                  className="text-right text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* For Token Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">For</span>
          </div>
          
          <div className="bg-input rounded-lg p-4">
            <div className="flex items-center justify-between">
              <TokenSelector 
                selectedToken={toToken} 
                onTokenSelect={setToToken} 
                availableTokens={POPULAR_TOKENS} 
              />
              <div className="text-right">
                <span className="text-lg font-semibold text-muted-foreground">
                  {fromAmount && limitPrice ? (Number(fromAmount) * Number(limitPrice)).toFixed(6) : "0.0"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Info */}
        {fromAmount && limitPrice && (
          <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Order valid until cancelled</span>
              </div>
            </div>
          </div>
        )}

        <Separator />

        {/* Create Order Button */}
        <Button 
          onClick={handleCreateOrder} 
          disabled={isOrderDisabled || isLoading} 
          className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold py-3"
        >
          {isLoading ? "Creating Order..." : "Create Limit Order"}
        </Button>

        {/* Disclaimer */}
        <div className="text-xs text-muted-foreground text-center">
          Order will execute when market price reaches your limit price.
        </div>
    </div>
  );
};