import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronDown } from "lucide-react";

interface Token {
  symbol: string;
  name: string;
  logo: string;
  network: string;
  networkLogo: string;
  price?: number;
}

interface TokenSelectorProps {
  selectedToken: Token;
  onTokenSelect: (token: Token) => void;
  availableTokens: Token[];
}

export const TokenSelector = ({ selectedToken, onTokenSelect, availableTokens }: TokenSelectorProps) => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "new" | "trending" | "top-volume" | "watchlist">("all");

  const filterTokens = (tokens: Token[], filter: string) => {
    switch (filter) {
      case "new":
        // Mock logic for new tokens - in real app, this would check creation date
        return tokens.filter(token => ["PEPE", "BONK", "WIF", "POPCAT"].includes(token.symbol));
      case "trending":
        // Mock logic for trending tokens
        return tokens.filter(token => ["SOL", "DOGE", "SHIB", "PEPE"].includes(token.symbol));
      case "top-volume":
        // Mock logic for top volume tokens
        return tokens.filter(token => ["BTC", "ETH", "SOL", "BNB"].includes(token.symbol));
      case "watchlist":
        // Mock logic for watchlist - in real app, this would come from user's saved tokens
        return tokens.filter(token => ["ETH", "SOL", "MATIC"].includes(token.symbol));
      default:
        return tokens;
    }
  };

  const filteredByCategory = filterTokens(availableTokens, activeFilter);
  
  const filteredTokens = filteredByCategory.filter(token =>
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.network.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTokenSelect = (token: Token) => {
    onTokenSelect(token);
    setOpen(false);
    setSearchQuery("");
    setActiveFilter("all");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="p-2 h-auto flex items-center gap-2 hover:bg-accent">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{selectedToken.logo}</span>
            <div className="text-left">
              <div className="font-semibold text-foreground">{selectedToken.symbol}</div>
              <div className="text-xs text-muted-foreground">{selectedToken.name}</div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-md bg-popover border border-border z-50">
        <DialogHeader>
          <DialogTitle>Select Token</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Filter Tabs */}
          <div className="flex gap-1 p-1 bg-secondary rounded-lg">
            {[
              { key: "all", label: "All" },
              { key: "new", label: "New" },
              { key: "trending", label: "Trending" },
              { key: "top-volume", label: "Volume" },
              { key: "watchlist", label: "Watchlist" }
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter(filter.key as any)}
                className={`flex-1 text-xs ${
                  activeFilter === filter.key 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by token name or network..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Token List */}
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {filteredTokens.map((token) => (
              <Button
                key={`${token.symbol}-${token.network}`}
                variant="ghost"
                onClick={() => handleTokenSelect(token)}
                className="w-full p-3 h-auto justify-start hover:bg-accent"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{token.logo}</span>
                    <div className="text-left">
                      <div className="font-semibold text-foreground">{token.symbol}</div>
                      <div className="text-sm text-muted-foreground">{token.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    {token.price && (
                      <div className="text-sm text-muted-foreground">
                        ${token.price.toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
              </Button>
            ))}
          </div>

          {filteredTokens.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              {searchQuery ? `No tokens found matching "${searchQuery}"` : `No ${activeFilter} tokens found`}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};