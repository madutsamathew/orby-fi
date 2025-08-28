import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Twitter, Shield, AlertTriangle, Eye, Users, Zap } from "lucide-react";

interface TokenData {
  symbol: string;
  name: string;
  logo: string;
  mcap: string;
  price: string;
  change24h: number;
  age: string;
  holders: number;
  twitter: boolean;
  audit: boolean;
  risk: "low" | "medium" | "high";
  volume: string;
  likes: number;
  comments: number;
}

export const TokenDiscovery = () => {
  const [selectedCategory, setSelectedCategory] = useState("new-pairs");

  const newPairs: TokenData[] = [
    {
      symbol: "GPTAX",
      name: "ChatGPT Official Tariff Meme",
      logo: "🤖",
      mcap: "$4K",
      price: "$486",
      change24h: 13,
      age: "5s",
      holders: 4,
      twitter: true,
      audit: false,
      risk: "high",
      volume: "0",
      likes: 6,
      comments: 3
    },
    {
      symbol: "CLIPPY",
      name: "The First AI",
      logo: "📎",
      mcap: "$3K",
      price: "$413",
      change24h: -3,
      age: "10s",
      holders: 3,
      twitter: false,
      audit: true,
      risk: "medium",
      volume: "0",
      likes: 2,
      comments: 1
    },
    {
      symbol: "WWF",
      name: "WORLD WAR FEE",
      logo: "⚔️",
      mcap: "$3K",
      price: "$351",
      change24h: 2,
      age: "13s",
      holders: 3,
      twitter: true,
      audit: false,
      risk: "high",
      volume: "34",
      likes: 8,
      comments: 2
    }
  ];

  const finalStretch: TokenData[] = [
    {
      symbol: "SolRef",
      name: "BuyxFly SolRefunder",
      logo: "💸",
      mcap: "$48K",
      price: "$22K",
      change24h: -60,
      age: "13h",
      holders: 70,
      twitter: true,
      audit: true,
      risk: "low",
      volume: "9",
      likes: 15,
      comments: 8
    },
    {
      symbol: "TMT",
      name: "TARIFF MAN TRUMP",
      logo: "🇺🇸",
      mcap: "$39K",
      price: "$9K",
      change24h: -8,
      age: "1h",
      holders: 231,
      twitter: true,
      audit: false,
      risk: "medium",
      volume: "288",
      likes: 45,
      comments: 12
    }
  ];

  const migrated: TokenData[] = [
    {
      symbol: "EMO",
      name: "Emo Axolotl",
      logo: "🦎",
      mcap: "$36K",
      price: "$384K",
      change24h: 19,
      age: "39m",
      holders: 686,
      twitter: true,
      audit: true,
      risk: "low",
      volume: "211",
      likes: 234,
      comments: 89
    },
    {
      symbol: "WOMBINO",
      name: "WOMBINO",
      logo: "🐨",
      mcap: "$3K",
      price: "$534K",
      change24h: 2,
      age: "1h",
      holders: 143,
      twitter: false,
      audit: true,
      risk: "medium",
      volume: "36",
      likes: 67,
      comments: 23
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-profit";
      case "medium": return "text-warning";
      case "high": return "text-loss";
      default: return "text-muted-foreground";
    }
  };

  const TokenCard = ({ token }: { token: TokenData }) => (
    <Card className="p-3 hover:bg-accent/50 cursor-pointer border border-border/50">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{token.logo}</span>
            <div>
              <div className="font-semibold text-sm">{token.symbol}</div>
              <div className="text-xs text-muted-foreground truncate max-w-[120px]">
                {token.name}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">MC {token.mcap}</div>
            <div className="text-xs font-medium">{token.price}</div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs">
          <div className={`flex items-center gap-1 ${token.change24h >= 0 ? 'text-profit' : 'text-loss'}`}>
            <TrendingUp className="w-3 h-3" />
            {token.change24h >= 0 ? '+' : ''}{token.change24h}%
          </div>
          <div className="text-muted-foreground">{token.age}</div>
          <div className="text-muted-foreground">H{token.holders}</div>
        </div>

        {/* Indicators */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {token.twitter && (
              <Badge variant="secondary" className="text-xs px-1 py-0">
                <Twitter className="w-3 h-3" />
              </Badge>
            )}
            {token.audit && (
              <Badge variant="secondary" className="text-xs px-1 py-0">
                <Shield className="w-3 h-3" />
              </Badge>
            )}
            <div className={`text-xs ${getRiskColor(token.risk)}`}>
              <AlertTriangle className="w-3 h-3" />
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {token.likes}
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {token.comments}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Zap className="w-6 h-6 text-primary" />
          Pulse
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">Display</Button>
          <Button variant="outline" size="sm">Quick Buy</Button>
          <Button variant="outline" size="sm">Amount</Button>
        </div>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="new-pairs">New Pairs</TabsTrigger>
          <TabsTrigger value="final-stretch">Final Stretch</TabsTrigger>
          <TabsTrigger value="migrated">Migrated</TabsTrigger>
        </TabsList>

        <TabsContent value="new-pairs" className="space-y-3 max-h-[600px] overflow-y-auto">
          {newPairs.map((token, index) => (
            <TokenCard key={index} token={token} />
          ))}
        </TabsContent>

        <TabsContent value="final-stretch" className="space-y-3 max-h-[600px] overflow-y-auto">
          {finalStretch.map((token, index) => (
            <TokenCard key={index} token={token} />
          ))}
        </TabsContent>

        <TabsContent value="migrated" className="space-y-3 max-h-[600px] overflow-y-auto">
          {migrated.map((token, index) => (
            <TokenCard key={index} token={token} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};