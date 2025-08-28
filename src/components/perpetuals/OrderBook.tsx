import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export const OrderBook = () => {
  // Generate sample order book data
  const generateOrderBookData = (basePrice: number, count: number, isAsk: boolean = false) => {
    const data: OrderBookEntry[] = [];
    let total = 0;
    
    for (let i = 0; i < count; i++) {
      const priceOffset = isAsk ? i * 0.05 : -i * 0.05;
      const price = basePrice + priceOffset;
      const size = Math.random() * 50 + 10;
      total += size;
      
      data.push({
        price: Math.round(price * 100) / 100,
        size: Math.round(size * 100) / 100,
        total: Math.round(total * 100) / 100,
      });
    }
    
    return isAsk ? data.reverse() : data;
  };

  const asks = generateOrderBookData(253.14, 12, true);
  const bids = generateOrderBookData(253.14, 12, false);

  const maxTotal = Math.max(
    Math.max(...asks.map(a => a.total)),
    Math.max(...bids.map(b => b.total))
  );

  return (
    <Card className="h-[400px]">
      <CardHeader className="py-3">
        <CardTitle className="text-sm">Order Book</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-3 gap-2 px-4 py-2 text-xs text-muted-foreground border-b border-border">
          <div>Price</div>
          <div className="text-right">Size</div>
          <div className="text-right">Total</div>
        </div>
        
        <ScrollArea className="h-[320px]">
          {/* Asks (Sell orders) */}
          <div className="space-y-0.5 p-2">
            {asks.map((ask, index) => (
              <div 
                key={`ask-${index}`} 
                className="relative grid grid-cols-3 gap-2 text-xs py-1 hover:bg-muted/50 cursor-pointer"
              >
                <div 
                  className="absolute right-0 top-0 h-full bg-loss/10"
                  style={{ width: `${(ask.total / maxTotal) * 100}%` }}
                />
                <div className="relative text-loss">{ask.price}</div>
                <div className="relative text-right">{ask.size}</div>
                <div className="relative text-right text-muted-foreground">{ask.total}</div>
              </div>
            ))}
          </div>

          {/* Spread */}
          <div className="px-4 py-2 text-center border-y border-border">
            <div className="text-xs text-muted-foreground">Spread</div>
            <div className="text-sm font-medium">0.05 (0.02%)</div>
          </div>

          {/* Bids (Buy orders) */}
          <div className="space-y-0.5 p-2">
            {bids.map((bid, index) => (
              <div 
                key={`bid-${index}`} 
                className="relative grid grid-cols-3 gap-2 text-xs py-1 hover:bg-muted/50 cursor-pointer"
              >
                <div 
                  className="absolute right-0 top-0 h-full bg-profit/10"
                  style={{ width: `${(bid.total / maxTotal) * 100}%` }}
                />
                <div className="relative text-profit">{bid.price}</div>
                <div className="relative text-right">{bid.size}</div>
                <div className="relative text-right text-muted-foreground">{bid.total}</div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};