import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Settings, Wallet, Bell, Filter } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const TopNav = () => {
  const location = useLocation();
  
  const mockAccounts = [
    { id: "all", name: "All Accounts", type: "all" },
    { id: "metamask", name: "MetaMask", type: "wallet", address: "0x1234...5678" },
    { id: "phantom", name: "Phantom", type: "wallet", address: "9WzD...7KpL" },
    { id: "ledger", name: "Ledger", type: "hardware", address: "0xabcd...efgh" },
    { id: "coinbase", name: "Coinbase Wallet", type: "wallet", address: "0x9876...5432" },
  ];
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <Link to="/trading" className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              OrbyFi
            </Link>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Button 
                variant="ghost" 
                className={`text-foreground hover:text-primary ${isActive('/trading') ? 'text-primary bg-accent' : ''}`}
                asChild
              >
                <Link to="/trading">Trading</Link>
              </Button>
              <Button 
                variant="ghost" 
                className={`text-foreground hover:text-primary ${isActive('/') ? 'text-primary bg-accent' : ''}`}
                asChild
              >
                <Link to="/">Discover</Link>
              </Button>
              <Button 
                variant="ghost" 
                className={`text-foreground hover:text-primary ${isActive('/portfolio') ? 'text-primary bg-accent' : ''}`}
                asChild
              >
                <Link to="/portfolio">Portfolio</Link>
              </Button>
              <Button 
                variant="ghost" 
                className={`text-foreground hover:text-primary ${isActive('/yield') ? 'text-primary bg-accent' : ''}`}
                asChild
              >
                <Link to="/yield">Earn Yield</Link>
              </Button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search tokens..."
                className="pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
            </Button>

            {/* Settings */}
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
              <Link to="/settings">
                <Settings className="w-5 h-5" />
              </Link>
            </Button>

            {/* Account Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select defaultValue="all">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select account" />
                </SelectTrigger>
                <SelectContent className="bg-popover border border-border z-50">
                  {mockAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      <div className="flex items-center gap-2">
                        <span>{account.name}</span>
                        {account.address && (
                          <span className="text-xs text-muted-foreground">
                            {account.address}
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Wallet Connection */}
            <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-medium">
              <Wallet className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;