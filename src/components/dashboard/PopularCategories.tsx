import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Token {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  logo: string;
}

interface Category {
  title: string;
  description: string;
  bgColor: string;
  tokens: Token[];
}

const PopularCategories = () => {
  const categories: Category[] = [
    {
      title: "AI",
      description: "Powering artificial intelligence projects",
      bgColor: "bg-gray-800",
      tokens: [
        {
          symbol: "NEAR",
          name: "NEAR Protocol",
          price: "$2.61",
          change: "5.76%",
          isPositive: true,
          logo: "🟢"
        },
        {
          symbol: "VIR",
          name: "Virtuals...",
          price: "$1.30",
          change: "8.19%",
          isPositive: true,
          logo: "💎"
        },
        {
          symbol: "ART",
          name: "Artificial...",
          price: "$0.695",
          change: "4.32%",
          isPositive: true,
          logo: "⚫"
        }
      ]
    },
    {
      title: "DeFi",
      description: "Onchain apps to lend, borrow and trade",
      bgColor: "bg-amber-900",
      tokens: [
        {
          symbol: "LINK",
          name: "Chainlink",
          price: "$26.50",
          change: "4.81%",
          isPositive: true,
          logo: "🔵"
        },
        {
          symbol: "ENA",
          name: "Ethena",
          price: "$0.727",
          change: "15.84%",
          isPositive: true,
          logo: "⚫"
        },
        {
          symbol: "AAVE",
          name: "Aave",
          price: "$321.55",
          change: "7.17%",
          isPositive: true,
          logo: "🟣"
        }
      ]
    },
    {
      title: "Social",
      description: "Blockchain social networks & communities",
      bgColor: "bg-teal-800",
      tokens: [
        {
          symbol: "CYBER",
          name: "CYBER",
          price: "$2.25",
          change: "5.97%",
          isPositive: true,
          logo: "🟢"
        },
        {
          symbol: "AI",
          name: "PublicAI",
          price: "$0.0580",
          change: "-0.74%",
          isPositive: false,
          logo: "⚫"
        },
        {
          symbol: "TOWNS",
          name: "Towns",
          price: "$0.0264",
          change: "2.87%",
          isPositive: true,
          logo: "🟣"
        }
      ]
    }
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Popular Categories</h2>
          <p className="text-muted-foreground">Organized by theme, industry or purpose</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-1">
            <div className="w-8 h-1 bg-primary rounded"></div>
            <div className="w-2 h-1 bg-muted rounded"></div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <Card 
            key={category.title} 
            className={`${category.bgColor} border-0 p-6 text-white overflow-hidden relative`}
          >
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold">{category.title}</h3>
                <ChevronRight className="h-4 w-4" />
              </div>
              <p className="text-white/70 text-sm">{category.description}</p>
            </div>

            <div className="space-y-3">
              {category.tokens.map((token, tokenIndex) => (
                <div key={tokenIndex} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-lg">
                      {token.logo}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{token.symbol}</div>
                      <div className="text-white/60 text-xs">{token.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm">{token.price}</div>
                    <div className={`text-xs ${token.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {token.isPositive ? '↗' : '↘'} {token.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PopularCategories;