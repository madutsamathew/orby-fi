import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Shield, Key, Smartphone, Eye, EyeOff, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const SecuritySettings = () => {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    twoFactorEnabled: true,
    biometricEnabled: false,
    sessionTimeout: "24h",
    transactionPin: true,
    whitelistEnabled: false
  });

  const handleEnable2FA = () => {
    toast({
      title: "2FA Setup",
      description: "Please use your authenticator app to scan the QR code.",
    });
  };

  const handleDisable2FA = () => {
    toast({
      title: "2FA Disabled",
      description: "Two-factor authentication has been disabled.",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Shield className="w-5 h-5" />
            <span>Security Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Two-Factor Authentication */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Two-Factor Authentication</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Key className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="two-factor" className="text-sm text-muted-foreground">
                    Authenticator app (TOTP)
                  </Label>
                  {settings.twoFactorEnabled && (
                    <Badge className="bg-success/20 text-success text-xs">
                      Enabled
                    </Badge>
                  )}
                </div>
                <Switch
                  id="two-factor"
                  checked={settings.twoFactorEnabled}
                  onCheckedChange={(checked) => {
                    setSettings(prev => ({ ...prev, twoFactorEnabled: checked }));
                    if (checked) {
                      handleEnable2FA();
                    } else {
                      handleDisable2FA();
                    }
                  }}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="biometric" className="text-sm text-muted-foreground">
                    Biometric authentication
                  </Label>
                </div>
                <Switch
                  id="biometric"
                  checked={settings.biometricEnabled}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, biometricEnabled: checked }))}
                />
              </div>
              
              {!settings.twoFactorEnabled && (
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-warning" />
                    <span className="text-sm text-warning">
                      Enable 2FA for enhanced account security
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Session & Access */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Session & Access</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="transaction-pin" className="text-sm text-muted-foreground">
                  Require PIN for transactions
                </Label>
                <Switch
                  id="transaction-pin"
                  checked={settings.transactionPin}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, transactionPin: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="whitelist" className="text-sm text-muted-foreground">
                  Withdraw address whitelist
                </Label>
                <Switch
                  id="whitelist"
                  checked={settings.whitelistEnabled}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, whitelistEnabled: checked }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Change Password */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Change Password</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="current-password" className="text-sm text-muted-foreground">
                  Current Password
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="current-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter current password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              
              <div>
                <Label htmlFor="new-password" className="text-sm text-muted-foreground">
                  New Password
                </Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="Enter new password"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="confirm-password" className="text-sm text-muted-foreground">
                  Confirm New Password
                </Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm new password"
                  className="mt-1"
                />
              </div>
              
              <Button variant="outline" className="w-full">
                Update Password
              </Button>
            </div>
          </div>

          <Separator />

          {/* Active Sessions */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Active Sessions</h3>
            <div className="space-y-3">
              <div className="p-3 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Current Device</p>
                    <p className="text-xs text-muted-foreground">Chrome on Windows • Last active: Now</p>
                  </div>
                  <Badge className="bg-success/20 text-success">
                    Active
                  </Badge>
                </div>
              </div>
              
              <Button variant="destructive" size="sm">
                Sign Out All Other Sessions
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};