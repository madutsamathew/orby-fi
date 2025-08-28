import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Bell, Volume2, Mail, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const NotificationSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    // Trade Notifications
    tradeExecuted: true,
    orderFilled: true,
    positionClosed: true,
    priceAlerts: true,
    
    // Social & Copy Trading
    copiedTraderActivity: false,
    socialMentions: false,
    leaderboardUpdates: false,
    
    // Yield & Rewards
    yieldPayouts: true,
    stakingRewards: true,
    liquidityRewards: true,
    
    // Platform Updates
    newFeatures: false,
    maintenanceAlerts: true,
    securityAlerts: true,
    
    // Delivery Methods
    pushNotifications: true,
    emailNotifications: false,
    soundEnabled: true,
    vibrationEnabled: true
  });

  const handleToggle = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  const testNotification = () => {
    toast({
      title: "🎁 Test Notification",
      description: "This is how notifications will appear!",
    });
  };

  const showRewardNotification = () => {
    toast({
      title: "🎁 0.12 SOL Received!",
      description: "Congratulations! Trade more to earn more!",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Bell className="w-5 h-5" />
            <span>Notification Preferences</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Trading Notifications */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Trading & Orders</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="trade-executed" className="text-sm text-muted-foreground">
                  Trade executed
                </Label>
                <Switch
                  id="trade-executed"
                  checked={settings.tradeExecuted}
                  onCheckedChange={() => handleToggle("tradeExecuted")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="order-filled" className="text-sm text-muted-foreground">
                  Order filled
                </Label>
                <Switch
                  id="order-filled"
                  checked={settings.orderFilled}
                  onCheckedChange={() => handleToggle("orderFilled")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="position-closed" className="text-sm text-muted-foreground">
                  Position closed
                </Label>
                <Switch
                  id="position-closed"
                  checked={settings.positionClosed}
                  onCheckedChange={() => handleToggle("positionClosed")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="price-alerts" className="text-sm text-muted-foreground">
                  Price alerts
                </Label>
                <Switch
                  id="price-alerts"
                  checked={settings.priceAlerts}
                  onCheckedChange={() => handleToggle("priceAlerts")}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Social & Copy Trading */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Social & Copy Trading</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="copied-trader" className="text-sm text-muted-foreground">
                  Copied trader activity
                </Label>
                <Switch
                  id="copied-trader"
                  checked={settings.copiedTraderActivity}
                  onCheckedChange={() => handleToggle("copiedTraderActivity")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="social-mentions" className="text-sm text-muted-foreground">
                  Social mentions
                </Label>
                <Switch
                  id="social-mentions"
                  checked={settings.socialMentions}
                  onCheckedChange={() => handleToggle("socialMentions")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="leaderboard-updates" className="text-sm text-muted-foreground">
                  Leaderboard updates
                </Label>
                <Switch
                  id="leaderboard-updates"
                  checked={settings.leaderboardUpdates}
                  onCheckedChange={() => handleToggle("leaderboardUpdates")}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Yield & Rewards */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Yield & Rewards</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="yield-payouts" className="text-sm text-muted-foreground">
                  Yield payouts
                </Label>
                <Switch
                  id="yield-payouts"
                  checked={settings.yieldPayouts}
                  onCheckedChange={() => handleToggle("yieldPayouts")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="staking-rewards" className="text-sm text-muted-foreground">
                  Staking rewards
                </Label>
                <Switch
                  id="staking-rewards"
                  checked={settings.stakingRewards}
                  onCheckedChange={() => handleToggle("stakingRewards")}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="liquidity-rewards" className="text-sm text-muted-foreground">
                  Liquidity rewards
                </Label>
                <Switch
                  id="liquidity-rewards"
                  checked={settings.liquidityRewards}
                  onCheckedChange={() => handleToggle("liquidityRewards")}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Delivery Methods */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Delivery Methods</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="push-notifications" className="text-sm text-muted-foreground">
                    Push notifications
                  </Label>
                </div>
                <Switch
                  id="push-notifications"
                  checked={settings.pushNotifications}
                  onCheckedChange={() => handleToggle("pushNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="email-notifications" className="text-sm text-muted-foreground">
                    Email notifications
                  </Label>
                </div>
                <Switch
                  id="email-notifications"
                  checked={settings.emailNotifications}
                  onCheckedChange={() => handleToggle("emailNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="sound-enabled" className="text-sm text-muted-foreground">
                    Sound enabled
                  </Label>
                </div>
                <Switch
                  id="sound-enabled"
                  checked={settings.soundEnabled}
                  onCheckedChange={() => handleToggle("soundEnabled")}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Test Notifications */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={testNotification} className="flex-1">
              Test Notification
            </Button>
            <Button onClick={showRewardNotification} className="flex-1 bg-gradient-primary hover:opacity-90">
              Test Reward Alert
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};