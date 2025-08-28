import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Banknote, TrendingUp } from "lucide-react";
import { YieldStrategyCard } from "./YieldStrategyCard";
import { YieldDepositModal } from "./YieldDepositModal";

// Mock active positions - in real app this would come from user data
const userActivePositions = ["1", "3"]; // User has positions in USDC and SOL-USDC

const strategies = [
  {
    id: "1",
    protocol: "MarginFi",
    asset: "USDC",
    apy: "12.3%",
    tvl: "$234M",
    risk: "Low",
    type: "Lending",
    category: "stables-only",
    icon: "💰",
    description: "Lend USDC to earn yield from borrowers - like a high-yield savings account",
    features: ["Auto-compound", "Instant withdrawal", "Battle-tested"]
  },
  {
    id: "2", 
    protocol: "Lido",
    asset: "SOL",
    apy: "7.2%",
    tvl: "$1.2B",
    risk: "Low",
    type: "Staking",
    category: "network-token",
    icon: "🪙",
    description: "Stake SOL and receive stSOL for liquid staking",
    features: ["Liquid staking", "No lockup", "Validator rewards"]
  },
  {
    id: "3",
    protocol: "JupiterLM",
    asset: "SOL-USDC",
    apy: "23.4%",
    tvl: "$89M", 
    risk: "Medium",
    type: "LP",
    category: "stables-sol",
    icon: "🌊",
    description: "Provide liquidity to SOL-USDC pool - stable exposure with SOL upside",
    features: ["High yield", "LP rewards", "Balanced exposure"]
  },
  {
    id: "4",
    protocol: "Marinade",
    asset: "mSOL",
    apy: "15.8%",
    tvl: "$156M",
    risk: "Medium", 
    type: "Restaking",
    category: "network-token",
    icon: "🔄",
    description: "Restake mSOL for additional rewards",
    features: ["Compound rewards", "mSOL native yield", "Restaking bonus"]
  },
  {
    id: "5",
    protocol: "Aave",
    asset: "USDT",
    apy: "8.7%",
    tvl: "$892M",
    risk: "Low",
    type: "Lending",
    category: "stables-only",
    icon: "🏦",
    description: "Supply USDT to Aave protocol - safe and steady like a savings account",
    features: ["Stable returns", "Instant liquidity", "Time-tested protocol"]
  },
  {
    id: "6",
    protocol: "Uniswap V3",
    asset: "ETH-USDC",
    apy: "18.2%",
    tvl: "$445M",
    risk: "Medium",
    type: "LP",
    category: "stables-eth",
    icon: "🦄",
    description: "Provide liquidity to ETH-USDC pool - stable base with ETH exposure",
    features: ["Fee rewards", "Concentrated liquidity", "ETH upside potential"]
  },
  {
    id: "7",
    protocol: "Compound",
    asset: "DAI",
    apy: "9.4%",
    tvl: "$567M",
    risk: "Low",
    type: "Lending",
    category: "stables-only",
    icon: "🏛️",
    description: "Lend DAI on Compound - decentralized savings with steady returns",
    features: ["Decentralized", "Auto-compound", "Proven protocol"]
  },
  {
    id: "8",
    protocol: "Curve",
    asset: "ETH-stETH",
    apy: "16.5%",
    tvl: "$723M",
    risk: "Low",
    type: "LP",
    category: "stables-eth",
    icon: "🏔️",
    description: "Provide liquidity to ETH-stETH pool - stable ETH exposure with staking rewards",
    features: ["Low impermanent loss", "Staking rewards", "Stable correlation"]
  }
];

export const YieldStrategies = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<any>(null);
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const handleDeposit = (strategy: any) => {
    setSelectedStrategy(strategy);
    setDepositModalOpen(true);
  };

  const handleWithdraw = (strategy: any) => {
    console.log("Withdrawing from strategy:", strategy.asset);
    // Handle withdrawal logic here
  };

  const getFilteredStrategies = () => {
    if (selectedFilter === "all") return strategies;
    return strategies.filter(strategy => strategy.category === selectedFilter);
  };

  return (
    <>
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-foreground">Available Strategies</CardTitle>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                <SelectTrigger className="w-[200px] bg-background border-border z-50">
                  <SelectValue placeholder="Filter by stability" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border shadow-lg z-50">
                  <SelectItem value="all">All Strategies</SelectItem>
                  <SelectItem value="stables-only">
                    <div className="flex items-center gap-2">
                      <Banknote className="w-4 h-4" />
                      <div>
                        <div className="font-medium">Stables Only</div>
                        <div className="text-xs text-muted-foreground">Like a savings account</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="stables-eth">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <div>
                        <div className="font-medium">Stables + ETH</div>
                        <div className="text-xs text-muted-foreground">Stable with ETH upside</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="stables-sol">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <div>
                        <div className="font-medium">Stables + SOL</div>
                        <div className="text-xs text-muted-foreground">Stable with SOL upside</div>
                      </div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-muted">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="lending">Lending</TabsTrigger>
              <TabsTrigger value="staking">Staking</TabsTrigger>
              <TabsTrigger value="lp">Liquidity</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-4 mt-6">
              {getFilteredStrategies().map((strategy) => (
                <YieldStrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  hasActivePosition={userActivePositions.includes(strategy.id)}
                  onDeposit={() => handleDeposit(strategy)}
                  onWithdraw={() => handleWithdraw(strategy)}
                />
              ))}
            </TabsContent>
            
            <TabsContent value="lending" className="space-y-4 mt-6">
              {getFilteredStrategies().filter(s => s.type === "Lending").map((strategy) => (
                <YieldStrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  hasActivePosition={userActivePositions.includes(strategy.id)}
                  onDeposit={() => handleDeposit(strategy)}
                  onWithdraw={() => handleWithdraw(strategy)}
                />
              ))}
            </TabsContent>
            
            <TabsContent value="staking" className="space-y-4 mt-6">
              {getFilteredStrategies().filter(s => s.type === "Staking").map((strategy) => (
                <YieldStrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  hasActivePosition={userActivePositions.includes(strategy.id)}
                  onDeposit={() => handleDeposit(strategy)}
                  onWithdraw={() => handleWithdraw(strategy)}
                />
              ))}
            </TabsContent>
            
            <TabsContent value="lp" className="space-y-4 mt-6">
              {getFilteredStrategies().filter(s => s.type === "LP").map((strategy) => (
                <YieldStrategyCard
                  key={strategy.id}
                  strategy={strategy}
                  hasActivePosition={userActivePositions.includes(strategy.id)}
                  onDeposit={() => handleDeposit(strategy)}
                  onWithdraw={() => handleWithdraw(strategy)}
                />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <YieldDepositModal
        open={depositModalOpen}
        onOpenChange={setDepositModalOpen}
        strategy={selectedStrategy}
      />
    </>
  );
};