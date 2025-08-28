import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Settings, Zap, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const TransactionSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    defaultSlippage: "0.5",
    mevProtection: true,
    autoApproval: false,
    priorityFee: "medium",
    gasOptimization: true,
    frontrunProtection: true
  });

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your transaction settings have been updated.",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Settings className="w-5 h-5" />
            <span>Transaction Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Slippage Settings */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Slippage Tolerance</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <Label htmlFor="slippage" className="text-sm text-muted-foreground min-w-[100px]">
                  Default slippage
                </Label>
                <div className="flex items-center space-x-2 flex-1">
                  <Input
                    id="slippage"
                    type="number"
                    step="0.1"
                    value={settings.defaultSlippage}
                    onChange={(e) => setSettings(prev => ({ ...prev, defaultSlippage: e.target.value }))}
                    className="w-20"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Higher slippage tolerance may result in worse prices but lower chance of failed transactions
              </p>
            </div>
          </div>

          <Separator />

          {/* MEV Protection */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">MEV Protection</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-success" />
                  <Label htmlFor="mev-protection" className="text-sm text-muted-foreground">
                    Enable MEV-resistant routing
                  </Label>
                </div>
                <Switch
                  id="mev-protection"
                  checked={settings.mevProtection}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, mevProtection: checked }))}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                🔒 Protect against sandwich attacks and front-running by using secure routing
              </p>
            </div>
          </div>

          <Separator />

          {/* Gas & Priority Settings */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Gas & Priority</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Label htmlFor="priority-fee" className="text-sm text-muted-foreground min-w-[100px]">
                  Priority fee
                </Label>
                <Select
                  value={settings.priorityFee}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, priorityFee: value }))}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-warning" />
                  <Label htmlFor="gas-optimization" className="text-sm text-muted-foreground">
                    Gas optimization
                  </Label>
                </div>
                <Switch
                  id="gas-optimization"
                  checked={settings.gasOptimization}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, gasOptimization: checked }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Security Features */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Security Features</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <Label htmlFor="auto-approval" className="text-sm text-muted-foreground">
                    Auto-approve transactions
                  </Label>
                </div>
                <Switch
                  id="auto-approval"
                  checked={settings.autoApproval}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, autoApproval: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="frontrun-protection" className="text-sm text-muted-foreground">
                  Front-running protection
                </Label>
                <Switch
                  id="frontrun-protection"
                  checked={settings.frontrunProtection}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, frontrunProtection: checked }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Save Button */}
          <Button onClick={handleSave} className="w-full bg-gradient-primary hover:opacity-90">
            Save Transaction Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};