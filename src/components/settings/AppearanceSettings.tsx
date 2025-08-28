import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Palette, Monitor, Moon, Sun, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const AppearanceSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    theme: "dark",
    language: "en",
    currency: "USD",
    timeFormat: "24h",
    chartType: "candlestick",
    animations: true,
    compactMode: false
  });

  const handleSave = () => {
    toast({
      title: "Appearance Updated",
      description: "Your appearance settings have been saved.",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-foreground">
            <Palette className="w-5 h-5" />
            <span>Appearance Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Settings */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Theme</h3>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={settings.theme === "dark" ? "default" : "outline"}
                className="flex flex-col items-center space-y-2 h-16"
                onClick={() => setSettings(prev => ({ ...prev, theme: "dark" }))}
              >
                <Moon className="w-4 h-4" />
                <span className="text-xs">Dark</span>
              </Button>
              <Button
                variant={settings.theme === "light" ? "default" : "outline"}
                className="flex flex-col items-center space-y-2 h-16"
                onClick={() => setSettings(prev => ({ ...prev, theme: "light" }))}
              >
                <Sun className="w-4 h-4" />
                <span className="text-xs">Light</span>
              </Button>
              <Button
                variant={settings.theme === "system" ? "default" : "outline"}
                className="flex flex-col items-center space-y-2 h-16"
                onClick={() => setSettings(prev => ({ ...prev, theme: "system" }))}
              >
                <Monitor className="w-4 h-4" />
                <span className="text-xs">System</span>
              </Button>
            </div>
          </div>

          <Separator />

          {/* Language & Region */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Language & Region</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <Label htmlFor="language" className="text-sm text-muted-foreground min-w-[80px]">
                    Language
                  </Label>
                </div>
                <Select
                  value={settings.language}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, language: value }))}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="ja">日本語</SelectItem>
                    <SelectItem value="ko">한국어</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center space-x-4">
                <Label htmlFor="currency" className="text-sm text-muted-foreground min-w-[100px]">
                  Display currency
                </Label>
                <Select
                  value={settings.currency}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, currency: value }))}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="JPY">JPY (¥)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center space-x-4">
                <Label htmlFor="time-format" className="text-sm text-muted-foreground min-w-[100px]">
                  Time format
                </Label>
                <Select
                  value={settings.timeFormat}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, timeFormat: value }))}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">12 Hour</SelectItem>
                    <SelectItem value="24h">24 Hour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Chart Settings */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Chart Display</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Label htmlFor="chart-type" className="text-sm text-muted-foreground min-w-[100px]">
                  Default chart type
                </Label>
                <Select
                  value={settings.chartType}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, chartType: value }))}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="candlestick">Candlestick</SelectItem>
                    <SelectItem value="line">Line</SelectItem>
                    <SelectItem value="area">Area</SelectItem>
                    <SelectItem value="bar">Bar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Separator />

          {/* Interface Options */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Interface</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="animations" className="text-sm text-muted-foreground">
                  Enable animations
                </Label>
                <Switch
                  id="animations"
                  checked={settings.animations}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, animations: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="compact-mode" className="text-sm text-muted-foreground">
                  Compact mode
                </Label>
                <Switch
                  id="compact-mode"
                  checked={settings.compactMode}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, compactMode: checked }))}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Save Button */}
          <Button onClick={handleSave} className="w-full bg-gradient-primary hover:opacity-90">
            Save Appearance Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};