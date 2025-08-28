import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Filter, Search, Star, MoreHorizontal, ExternalLink } from "lucide-react";
const tokens = [{
  symbol: "GOAT",
  name: "Goatseus Maximus",
  price: "$0.532",
  priceChange: "+47.82%",
  volume: "$134M",
  volumeChange: "+234.5%",
  marketCap: "$532M",
  liquidity: "$8.2M",
  isPositive: true,
  chain: "SOL",
  avatar: "🐐",
  isVerified: true,
  age: "2h"
}, {
  symbol: "PNUT",
  name: "Peanut the Squirrel",
  price: "$1.45",
  priceChange: "+1247.3%",
  volume: "$273M",
  volumeChange: "+890.2%",
  marketCap: "$1.45B",
  liquidity: "$15.7M",
  isPositive: true,
  chain: "SOL",
  avatar: "🥜",
  isVerified: true,
  age: "3h"
}, {
  symbol: "BILLY",
  name: "Billy",
  price: "$0.0349",
  priceChange: "+78.4%",
  volume: "$49M",
  volumeChange: "+156.8%",
  marketCap: "$349M",
  liquidity: "$4.2M",
  isPositive: true,
  chain: "SOL",
  avatar: "🦆",
  isVerified: false,
  age: "1h"
}, {
  symbol: "TRUMPMAN",
  name: "Trumpman",
  price: "$0.1306",
  priceChange: "+123.7%",
  volume: "$108M",
  volumeChange: "+567.1%",
  marketCap: "$130M",
  liquidity: "$2.8M",
  isPositive: true,
  chain: "SOL",
  avatar: "🤵",
  isVerified: false,
  age: "45m"
}, {
  symbol: "$MOODENG",
  name: "Moo Deng",
  price: "$0.18M",
  priceChange: "+67.3%",
  volume: "$40M",
  volumeChange: "+234.1%",
  marketCap: "$180M",
  liquidity: "$5.1M",
  isPositive: true,
  chain: "SOL",
  avatar: "🦛",
  isVerified: true,
  age: "6h"
}];
const TrendingTokens = () => {
  const [selectedFilter, setSelectedFilter] = useState("trending");
  const [searchQuery, setSearchQuery] = useState("");
  const filters = [{
    id: "trending",
    label: "Trending"
  }, {
    id: "new",
    label: "New"
  }, {
    id: "top-volume",
    label: "Top Volume"
  }, {
    id: "top-gainers",
    label: "Top Gainers"
  }, {
    id: "watchlist",
    label: "Watchlist"
  }];
  const filteredTokens = tokens.filter(token => {
    const matchesSearch = token.name.toLowerCase().includes(searchQuery.toLowerCase()) || token.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });
  return <Card className="bg-card/30 border-border backdrop-blur-sm">
      <CardHeader className="pb-4">
        
        
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input type="text" placeholder="Search by token name or contract address..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-input/50 border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 focus:bg-input transition-all" />
          </div>
          <div className="flex gap-1 overflow-x-auto">
            {filters.map(filter => <Button key={filter.id} variant={selectedFilter === filter.id ? "default" : "ghost"} size="sm" onClick={() => setSelectedFilter(filter.id)} className={`whitespace-nowrap transition-all ${selectedFilter === filter.id ? "bg-primary text-primary-foreground" : "hover:bg-accent/80"}`}>
                {filter.label}
              </Button>)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {/* Desktop Table View */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-12 gap-3 px-6 py-3 text-xs font-medium text-muted-foreground border-b border-border/50 bg-accent/20">
            <div className="col-span-3">Token</div>
            <div className="col-span-2 text-right">Price</div>
            <div className="col-span-1 text-right">24h%</div>
            <div className="col-span-2 text-right">Volume</div>
            <div className="col-span-2 text-right">Market Cap</div>
            <div className="col-span-1 text-right">Liquidity</div>
            <div className="col-span-1 text-center">Actions</div>
          </div>
          {filteredTokens.map((token, index) => <div key={index} className="grid grid-cols-12 gap-3 px-6 py-4 hover:bg-accent/30 transition-all duration-200 border-b border-border/30 last:border-b-0 group">
              <div className="col-span-3 flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/30 rounded-full flex items-center justify-center text-lg border border-border/50">
                    {token.avatar}
                  </div>
                  {token.isVerified && <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center space-x-2">
                    <div className="font-semibold text-foreground truncate">{token.symbol}</div>
                    <Badge variant="outline" className="text-xs px-1.5 py-0.5 text-muted-foreground">
                      {token.chain}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground truncate">{token.name}</div>
                  <div className="text-xs text-muted-foreground/70">{token.age}</div>
                </div>
              </div>
              
              <div className="col-span-2 flex flex-col items-end justify-center">
                <div className="font-mono font-semibold text-foreground">{token.price}</div>
              </div>
              
              <div className="col-span-1 flex flex-col items-end justify-center">
                <div className={`font-mono font-semibold flex items-center ${token.isPositive ? 'text-success' : 'text-destructive'}`}>
                  {token.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {token.priceChange}
                </div>
              </div>
              
              <div className="col-span-2 flex flex-col items-end justify-center">
                <div className="font-mono text-foreground">{token.volume}</div>
                <div className="text-xs text-success">+{token.volumeChange}</div>
              </div>
              
              <div className="col-span-2 flex flex-col items-end justify-center">
                <div className="font-mono text-foreground">{token.marketCap}</div>
              </div>
              
              <div className="col-span-1 flex flex-col items-end justify-center">
                <div className="font-mono text-sm text-muted-foreground">{token.liquidity}</div>
              </div>
              
              <div className="col-span-1 flex items-center justify-center space-x-1">
                <Button size="sm" className="bg-primary/90 hover:bg-primary text-primary-foreground px-3 py-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Buy
                </Button>
              </div>
            </div>)}
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-3 p-4">
          {filteredTokens.map((token, index) => <div key={index} className="bg-accent/20 rounded-xl p-4 border border-border/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/30 rounded-full flex items-center justify-center text-xl border border-border/50">
                      {token.avatar}
                    </div>
                    {token.isVerified && <div className="absolute -top-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                      </div>}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className="font-semibold text-foreground">{token.symbol}</div>
                      <Badge variant="outline" className="text-xs">{token.chain}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">{token.name}</div>
                    <div className="text-xs text-muted-foreground/70">{token.age}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-foreground">{token.price}</div>
                  <div className={`text-sm font-medium flex items-center justify-end ${token.isPositive ? 'text-success' : 'text-destructive'}`}>
                    {token.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    {token.priceChange}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div className="space-y-1">
                  <div className="text-muted-foreground text-xs">Volume 24h</div>
                  <div className="font-mono text-foreground">{token.volume}</div>
                  <div className="text-xs text-success">+{token.volumeChange}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground text-xs">Market Cap</div>
                  <div className="font-mono text-foreground">{token.marketCap}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground text-xs">Liquidity</div>
                  <div className="font-mono text-muted-foreground">{token.liquidity}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground text-xs">Age</div>
                  <div className="text-foreground">{token.age}</div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1 bg-primary/90 hover:bg-primary text-primary-foreground font-medium">
                  Buy {token.symbol}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Star className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>)}
        </div>
      </CardContent>
    </Card>;
};
export default TrendingTokens;