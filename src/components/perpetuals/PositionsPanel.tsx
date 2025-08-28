import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Position {
  symbol: string;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  markPrice: number;
  pnl: number;
  pnlPercent: number;
  margin: number;
  liquidationPrice: number;
}

interface Order {
  symbol: string;
  side: "buy" | "sell";
  type: "market" | "limit";
  size: number;
  price?: number;
  status: "pending" | "filled" | "cancelled";
}

export const PositionsPanel = () => {
  // Sample data
  const positions: Position[] = [
    {
      symbol: "SOL-PERP",
      side: "long",
      size: 10.5,
      entryPrice: 248.50,
      markPrice: 253.14,
      pnl: 48.72,
      pnlPercent: 1.87,
      margin: 261.23,
      liquidationPrice: 223.65,
    },
  ];

  const orders: Order[] = [
    {
      symbol: "BTC-PERP",
      side: "buy",
      type: "limit",
      size: 0.1,
      price: 96500,
      status: "pending",
    },
  ];

  return (
    <Card>
      <CardHeader className="py-3">
        <CardTitle className="text-sm">Positions & Orders</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="positions" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-none border-b border-border">
            <TabsTrigger value="positions" className="rounded-none">
              Positions ({positions.length})
            </TabsTrigger>
            <TabsTrigger value="orders" className="rounded-none">
              Orders ({orders.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="rounded-none">
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="positions" className="m-0">
            {positions.length > 0 ? (
              <div className="p-4">
                {positions.map((position, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{position.symbol}</span>
                        <Badge 
                          variant={position.side === "long" ? "default" : "destructive"}
                          className={position.side === "long" ? "bg-profit text-profit-foreground" : "bg-loss text-destructive-foreground"}
                        >
                          {position.side.toUpperCase()}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        Close
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="text-muted-foreground">Size</div>
                        <div>{position.size}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Entry Price</div>
                        <div>${position.entryPrice}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Mark Price</div>
                        <div>${position.markPrice}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">PnL</div>
                        <div className={position.pnl >= 0 ? "text-profit" : "text-loss"}>
                          ${position.pnl.toFixed(2)} ({position.pnlPercent >= 0 ? "+" : ""}{position.pnlPercent.toFixed(2)}%)
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Margin</div>
                        <div>${position.margin}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Liq. Price</div>
                        <div className="text-warning">${position.liquidationPrice}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                No open positions
              </div>
            )}
          </TabsContent>

          <TabsContent value="orders" className="m-0">
            {orders.length > 0 ? (
              <div className="p-4">
                {orders.map((order, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{order.symbol}</span>
                        <Badge variant="outline">{order.type.toUpperCase()}</Badge>
                        <Badge 
                          variant={order.side === "buy" ? "default" : "destructive"}
                          className={order.side === "buy" ? "bg-profit text-profit-foreground" : "bg-loss text-destructive-foreground"}
                        >
                          {order.side.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Size: {order.size} {order.price && `@ $${order.price}`}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Cancel
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                No open orders
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="m-0">
            <div className="p-8 text-center text-muted-foreground">
              No trading history
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};