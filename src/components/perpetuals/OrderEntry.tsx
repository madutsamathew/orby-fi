import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

export const OrderEntry = () => {
  const [orderType, setOrderType] = useState("market");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [leverage, setLeverage] = useState([10]);

  return (
    <Card>
      <CardHeader className="py-3">
        <CardTitle className="text-sm">Order Entry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Order Type */}
        <Tabs value={orderType} onValueChange={setOrderType}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="limit">Limit</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Leverage */}
        <div className="space-y-2">
          <Label className="text-xs">Leverage: {leverage[0]}x</Label>
          <Slider
            value={leverage}
            onValueChange={setLeverage}
            max={50}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1x</span>
            <span>25x</span>
            <span>50x</span>
          </div>
        </div>

        {/* Price (for limit orders) */}
        {orderType === "limit" && (
          <div className="space-y-2">
            <Label htmlFor="price" className="text-xs">Price</Label>
            <Input
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="text-right"
            />
          </div>
        )}

        {/* Amount */}
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-xs">Size</Label>
          <Input
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="text-right"
          />
        </div>

        {/* Quick percentage buttons */}
        <div className="grid grid-cols-4 gap-2">
          {["25%", "50%", "75%", "100%"].map((percent) => (
            <Button
              key={percent}
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => {
                // Calculate amount based on percentage of available balance
                const balance = 1000; // Mock balance
                const calculatedAmount = (balance * parseFloat(percent)) / 100;
                setAmount(calculatedAmount.toString());
              }}
            >
              {percent}
            </Button>
          ))}
        </div>

        {/* Order buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="default"
            className="bg-profit hover:bg-profit/90 text-profit-foreground"
            onClick={() => setSide("buy")}
          >
            Buy / Long
          </Button>
          <Button
            variant="default"
            className="bg-loss hover:bg-loss/90 text-destructive-foreground"
            onClick={() => setSide("sell")}
          >
            Sell / Short
          </Button>
        </div>

        {/* Order summary */}
        <div className="space-y-1 text-xs border-t border-border pt-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Available:</span>
            <span>$1,000.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Position Size:</span>
            <span>${(parseFloat(amount || "0") * leverage[0]).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Est. Margin:</span>
            <span>${(parseFloat(amount || "0")).toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};