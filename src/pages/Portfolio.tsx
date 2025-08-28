import { useState } from "react";
import { WalletDashboard } from "@/components/wallet/WalletDashboard";
import { WalletConnectModal } from "@/components/wallet/WalletConnectModal";
import { DepositModal } from "@/components/wallet/DepositModal";
import { PortfolioOverview } from "@/components/wallet/PortfolioOverview";
import TopNav from "@/components/layout/TopNav";

const Portfolio = () => {
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* Detailed Portfolio Overview */}
          <PortfolioOverview />
          
          {/* Wallet Dashboard */}
          <WalletDashboard 
            onConnectWallet={() => setIsConnectModalOpen(true)}
            onDeposit={(wallet) => {
              setSelectedWallet(wallet);
              setIsDepositModalOpen(true);
            }}
          />
        </div>
      </div>

      {/* Modals */}
      <WalletConnectModal 
        open={isConnectModalOpen}
        onOpenChange={setIsConnectModalOpen}
      />
      
      <DepositModal
        open={isDepositModalOpen}
        onOpenChange={setIsDepositModalOpen}
        walletType={selectedWallet}
      />
    </div>
  );
};

export default Portfolio;