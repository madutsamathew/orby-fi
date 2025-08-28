import TopNav from "@/components/layout/TopNav";
import { YieldStrategies } from "@/components/yield/YieldStrategies";
import { YieldOverview } from "@/components/yield/YieldOverview";
import { ActivePositions } from "@/components/yield/ActivePositions";

const Yield = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-muted-foreground">
            Discover and participate in yield opportunities across DeFi protocols
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <YieldOverview />
            <YieldStrategies />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ActivePositions />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Yield;