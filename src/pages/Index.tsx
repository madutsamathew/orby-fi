import TopNav from "@/components/layout/TopNav";
import TrendingTokens from "@/components/dashboard/TrendingTokens";
import NewsWidget from "@/components/dashboard/NewsWidget";
import PopularCategories from "@/components/dashboard/PopularCategories";
import { TraderLeaderboard } from "@/components/pulse/TraderLeaderboard";
import { SocialFeed } from "@/components/pulse/SocialFeed";
import { ActivityFeed } from "@/components/pulse/ActivityFeed";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Popular Categories Section */}
        <PopularCategories />
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Trending Tokens - Takes up 3 columns */}
          <div className="lg:col-span-3">
            <TrendingTokens />
          </div>
          
          {/* Sidebar - Takes up 1 column */}
          <div className="space-y-6">
            <NewsWidget />
          </div>
        </div>

        {/* Social & Trading Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TraderLeaderboard />
          <SocialFeed />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
};

export default Index;
