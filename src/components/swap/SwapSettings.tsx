import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { X, Info } from "lucide-react";

interface SwapSettingsProps {
  onClose: () => void;
}

export const SwapSettings = ({ onClose }: SwapSettingsProps) => {
  const [slippage, setSlippage] = useState("0.5");
  const [deadline, setDeadline] = useState("20");
  const [gasPrice, setGasPrice] = useState("auto");

  const slippagePresets = ["0.1", "0.5", "1.0"];
  const gasPrices = ["slow", "standard", "fast", "auto"];

  return (
    <Card className="bg-muted border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Transaction Settings</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Slippage Tolerance */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Slippage Tolerance</Label>
            <Info className="w-3 h-3 text-muted-foreground" />
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {slippagePresets.map((preset) => (
                <Button
                  key={preset}
                  variant={slippage === preset ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSlippage(preset)}
                  className="text-xs"
                >
                  {preset}%
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={slippage}
                onChange={(e) => setSlippage(e.target.value)}
                className="w-16 h-8 text-xs"
                step="0.1"
                min="0"
                max="50"
              />
              <span className="text-xs text-muted-foreground">%</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Transaction Deadline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Transaction Deadline</Label>
            <Info className="w-3 h-3 text-muted-foreground" />
          </div>
          
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-20 h-8 text-xs"
              min="1"
              max="4320"
            />
            <span className="text-xs text-muted-foreground">minutes</span>
          </div>
        </div>

        <Separator />

        {/* Gas Price */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Gas Price</Label>
            <Info className="w-3 h-3 text-muted-foreground" />
          </div>
          
          <div className="flex gap-1">
            {gasPrices.map((price) => (
              <Button
                key={price}
                variant={gasPrice === price ? "default" : "outline"}
                size="sm"
                onClick={() => setGasPrice(price)}
                className="text-xs capitalize flex-1"
              >
                {price}
              </Button>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-background rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">MEV Protection</span>
            <Badge variant="outline" className="text-xs">Enabled</Badge>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Bridge Routing</span>
            <Badge variant="outline" className="text-xs">Auto</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};