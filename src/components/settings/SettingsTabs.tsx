import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationSettings } from "./NotificationSettings";
import { TransactionSettings } from "./TransactionSettings";
import { AppearanceSettings } from "./AppearanceSettings";
import { SecuritySettings } from "./SecuritySettings";
import { ConnectedAccounts } from "./ConnectedAccounts";
import { Bell, Settings, Palette, Shield, Wallet } from "lucide-react";

export const SettingsTabs = () => {
  return (
    <Tabs defaultValue="notifications" className="w-full">
      <TabsList className="grid w-full grid-cols-5 bg-muted">
        <TabsTrigger value="notifications" className="flex items-center space-x-2">
          <Bell className="w-4 h-4" />
          <span className="hidden sm:inline">Notifications</span>
        </TabsTrigger>
        <TabsTrigger value="trading" className="flex items-center space-x-2">
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Trading</span>
        </TabsTrigger>
        <TabsTrigger value="appearance" className="flex items-center space-x-2">
          <Palette className="w-4 h-4" />
          <span className="hidden sm:inline">Appearance</span>
        </TabsTrigger>
        <TabsTrigger value="security" className="flex items-center space-x-2">
          <Shield className="w-4 h-4" />
          <span className="hidden sm:inline">Security</span>
        </TabsTrigger>
        <TabsTrigger value="accounts" className="flex items-center space-x-2">
          <Wallet className="w-4 h-4" />
          <span className="hidden sm:inline">Accounts</span>
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="notifications" className="mt-6">
        <NotificationSettings />
      </TabsContent>
      
      <TabsContent value="trading" className="mt-6">
        <TransactionSettings />
      </TabsContent>
      
      <TabsContent value="appearance" className="mt-6">
        <AppearanceSettings />
      </TabsContent>
      
      <TabsContent value="security" className="mt-6">
        <SecuritySettings />
      </TabsContent>
      
      <TabsContent value="accounts" className="mt-6">
        <ConnectedAccounts />
      </TabsContent>
    </Tabs>
  );
};