import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowDownUp, Settings, Info } from "lucide-react";
import { TokenSelector } from "./TokenSelector";
import { SwapSettings } from "./SwapSettings";
interface Token {
  symbol: string;
  name: string;
  logo: string;
  network: string;
  networkLogo: string;
  price?: number;
}

interface SwapInterfaceProps {
  showSettings?: boolean;
  onSettingsChange?: (show: boolean) => void;
}
const POPULAR_TOKENS: Token[] = [{
  symbol: "ETH",
  name: "Ethereum",
  logo: "⟠",
  network: "Ethereum",
  networkLogo: "⟠"
}, {
  symbol: "SOL",
  name: "Solana",
  logo: "◎",
  network: "Solana",
  networkLogo: "◎"
}, {
  symbol: "BTC",
  name: "Bitcoin",
  logo: "₿",
  network: "Bitcoin",
  networkLogo: "₿"
}, {
  symbol: "USDC",
  name: "USD Coin",
  logo: "💎",
  network: "Ethereum",
  networkLogo: "⟠"
}, {
  symbol: "USDT",
  name: "Tether",
  logo: "₮",
  network: "Ethereum",
  networkLogo: "⟠"
}, {
  symbol: "BNB",
  name: "BNB",
  logo: "🔶",
  network: "BSC",
  networkLogo: "🔶"
}];
export const SwapInterface = ({ showSettings: externalShowSettings, onSettingsChange }: SwapInterfaceProps = {}) => {
  const [fromToken, setFromToken] = useState<Token>(POPULAR_TOKENS[0]);
  const [toToken, setToToken] = useState<Token>(POPULAR_TOKENS[1]);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [internalShowSettings, setInternalShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const showSettings = externalShowSettings ?? internalShowSettings;
  const setShowSettings = onSettingsChange ?? setInternalShowSettings;
  const handleSwapTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
    const tempAmount = fromAmount;
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };
  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    // Simulate rate calculation
    if (value && !isNaN(Number(value))) {
      const mockRate = 0.0032; // ETH to SOL example rate
      const calculatedAmount = (Number(value) * mockRate).toFixed(6);
      setToAmount(calculatedAmount);
    } else {
      setToAmount("");
    }
  };
  const handleSwap = async () => {
    setIsLoading(true);
    // Simulate swap execution
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    // Show success message or redirect
  };
  const isSwapDisabled = !fromAmount || !toAmount || Number(fromAmount) <= 0;
  return <div className="space-y-4">
        {/* Settings Panel */}
        {showSettings && <SwapSettings onClose={() => setShowSettings(false)} />}

        {/* From Token Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">From</span>
            <span className="text-muted-foreground">Balance: 0.0</span>
          </div>
          
          <div className="bg-input rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <TokenSelector selectedToken={fromToken} onTokenSelect={setFromToken} availableTokens={POPULAR_TOKENS} />
              <div className="text-right">
                <Input type="number" placeholder="0.0" value={fromAmount} onChange={e => handleFromAmountChange(e.target.value)} className="text-right text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0" />
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span></span>
              <span>≈ $0.00</span>
            </div>
          </div>
        </div>

        {/* Swap Direction Button */}
        <div className="flex justify-center">
          <Button variant="outline" size="sm" onClick={handleSwapTokens} className="rounded-full p-2 border-border hover:bg-accent">
            <ArrowDownUp className="w-4 h-4" />
          </Button>
        </div>

        {/* To Token Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">To</span>
            <span className="text-muted-foreground">Balance: 0.0</span>
          </div>
          
          <div className="bg-input rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <TokenSelector selectedToken={toToken} onTokenSelect={setToToken} availableTokens={POPULAR_TOKENS} />
              <div className="text-right">
                <Input type="number" placeholder="0.0" value={toAmount} readOnly className="text-right text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0" />
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span></span>
              <span>≈ $0.00</span>
            </div>
          </div>
        </div>

        {/* Rate Information */}
        {fromAmount && toAmount && <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Rate</span>
              </div>
              <span className="text-foreground">
                1 {fromToken.symbol} ≈ {(Number(toAmount) / Number(fromAmount)).toFixed(6)} {toToken.symbol}
              </span>
            </div>
          </div>}

        <Separator />

        {/* Swap Button */}
        <Button onClick={handleSwap} disabled={isSwapDisabled || isLoading} className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold py-3">
          {isLoading ? "Swapping..." : "Swap"}
        </Button>

        {/* Disclaimer */}
        <div className="text-xs text-muted-foreground text-center">Review transaction details before confirming.</div>
    </div>;
};