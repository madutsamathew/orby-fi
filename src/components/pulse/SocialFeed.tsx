import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Twitter, MessageCircle, Heart, Repeat2 } from "lucide-react";

interface SocialPost {
  id: string;
  platform: "twitter" | "telegram";
  author: string;
  handle: string;
  content: string;
  token?: string;
  sentiment: "bullish" | "bearish" | "neutral";
  likes: number;
  retweets: number;
  time: string;
}

export const SocialFeed = () => {
  const posts: SocialPost[] = [
    {
      id: "1",
      platform: "twitter",
      author: "CryptoGuru",
      handle: "@cryptoguru",
      content: "🔥 $SOL looking strong above $250! New ATH incoming? #Solana",
      token: "SOL",
      sentiment: "bullish",
      likes: 234,
      retweets: 56,
      time: "2m"
    },
    {
      id: "2",
      platform: "twitter",
      author: "DeFiWhale",
      handle: "@defiwhale",
      content: "Just aped into $PEPE. This looks like the next 100x gem 💎",
      token: "PEPE",
      sentiment: "bullish",
      likes: 89,
      retweets: 23,
      time: "5m"
    },
    {
      id: "3",
      platform: "twitter",
      author: "TokenAnalyst",
      handle: "@tokenanalyst",
      content: "Market looking shaky. Might be time to take some profits 📉",
      sentiment: "bearish",
      likes: 45,
      retweets: 12,
      time: "8m"
    }
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish": return "bg-profit/20 text-profit";
      case "bearish": return "bg-loss/20 text-loss";
      case "neutral": return "bg-muted/20 text-muted-foreground";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Twitter className="w-4 h-4" />
          Social Sentiment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="space-y-2 pb-3 border-b border-border/50 last:border-b-0">
            <div className="flex items-start gap-2">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs">
                  {post.author.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 text-xs">
                  <span className="font-medium">{post.author}</span>
                  <span className="text-muted-foreground">{post.handle}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{post.time}</span>
                </div>
                <p className="text-xs mt-1 leading-relaxed">{post.content}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className={getSentimentColor(post.sentiment)}>
                  {post.sentiment}
                </Badge>
                {post.token && (
                  <Badge variant="outline" className="text-xs">
                    ${post.token}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  {post.likes}
                </div>
                <div className="flex items-center gap-1">
                  <Repeat2 className="w-3 h-3" />
                  {post.retweets}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="text-center">
          <button className="text-xs text-muted-foreground hover:text-foreground">
            View More Posts
          </button>
        </div>
      </CardContent>
    </Card>
  );
};