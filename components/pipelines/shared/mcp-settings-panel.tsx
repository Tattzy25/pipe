'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Settings2, Save } from 'lucide-react';

export interface MCPSettings {
  aspectRatio: string;
  model: string;
  negativePrompt: string;
  seed: string;
  cfgScale: string;
  steps: string;
  useGroqSafety: boolean;
  groqModel: string;
  outputFormat: string;
}

interface MCPSettingsPanelProps {
  settings: MCPSettings;
  onChange: (settings: MCPSettings) => void;
  onSave?: () => void;
}

export function MCPSettingsPanel({ settings, onChange, onSave }: MCPSettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateSetting = (key: keyof MCPSettings, value: string | boolean) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-5 w-5" />
              Advanced Settings
            </CardTitle>
            <CardDescription>
              Fine-tune image generation parameters
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? 'Hide' : 'Show'} Settings
          </Button>
        </div>
      </CardHeader>

      {isOpen && (
        <CardContent className="space-y-6">
          {/* Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="model">Stability AI Model</Label>
            <Select
              value={settings.model}
              onValueChange={(val) => updateSetting('model', val)}
            >
              <SelectTrigger id="model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sd3.5-large">
                  SD 3.5 Large ($0.065) - Best Quality
                </SelectItem>
                <SelectItem value="sd3.5-large-turbo">
                  SD 3.5 Turbo ($0.04) - Faster
                </SelectItem>
                <SelectItem value="sd3.5-medium">
                  SD 3.5 Medium ($0.035) - Balanced
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Aspect Ratio */}
          <div className="space-y-2">
            <Label htmlFor="aspect-ratio">Aspect Ratio</Label>
            <Select
              value={settings.aspectRatio}
              onValueChange={(val) => updateSetting('aspectRatio', val)}
            >
              <SelectTrigger id="aspect-ratio">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1:1">1:1 - Square</SelectItem>
                <SelectItem value="16:9">16:9 - Landscape</SelectItem>
                <SelectItem value="9:16">9:16 - Portrait</SelectItem>
                <SelectItem value="21:9">21:9 - Ultrawide</SelectItem>
                <SelectItem value="4:5">4:5 - Portrait (Instagram)</SelectItem>
                <SelectItem value="5:4">5:4 - Landscape</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Output Format */}
          <div className="space-y-2">
            <Label htmlFor="output-format">Output Format</Label>
            <Select
              value={settings.outputFormat}
              onValueChange={(val) => updateSetting('outputFormat', val)}
            >
              <SelectTrigger id="output-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG (Lossless)</SelectItem>
                <SelectItem value="jpeg">JPEG (Smaller file)</SelectItem>
                <SelectItem value="webp">WebP (Modern)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Negative Prompt */}
          <div className="space-y-2">
            <Label htmlFor="negative-prompt">
              Negative Prompt (What to avoid)
            </Label>
            <Textarea
              id="negative-prompt"
              value={settings.negativePrompt}
              onChange={(e) => updateSetting('negativePrompt', e.target.value)}
              placeholder="blurry, low quality, distorted, ugly..."
              rows={2}
              className="resize-none font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Describe what you don&apos;t want in the image
            </p>
          </div>

          {/* Advanced Parameters */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="seed">
                Seed
                <span className="text-xs text-muted-foreground ml-2">(0 = random)</span>
              </Label>
              <Input
                id="seed"
                type="number"
                value={settings.seed}
                onChange={(e) => updateSetting('seed', e.target.value)}
                placeholder="0"
                min="0"
                max="4294967295"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cfg-scale">
                CFG Scale
                <span className="text-xs text-muted-foreground ml-2">(1-35)</span>
              </Label>
              <Input
                id="cfg-scale"
                type="number"
                value={settings.cfgScale}
                onChange={(e) => updateSetting('cfgScale', e.target.value)}
                placeholder="7"
                min="1"
                max="35"
                step="0.1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="steps">
                Steps
                <span className="text-xs text-muted-foreground ml-2">(10-100)</span>
              </Label>
              <Input
                id="steps"
                type="number"
                value={settings.steps}
                onChange={(e) => updateSetting('steps', e.target.value)}
                placeholder="50"
                min="10"
                max="100"
              />
            </div>
          </div>

          {/* Groq Settings */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Content Safety Check (Groq)</Label>
                <p className="text-xs text-muted-foreground">
                  Validate prompts before generation
                </p>
              </div>
              <Switch
                checked={settings.useGroqSafety}
                onCheckedChange={(val) => updateSetting('useGroqSafety', val)}
              />
            </div>

            {settings.useGroqSafety && (
              <div className="space-y-2">
                <Label htmlFor="groq-model">Groq Model</Label>
                <Select
                  value={settings.groqModel}
                  onValueChange={(val) => updateSetting('groqModel', val)}
                >
                  <SelectTrigger id="groq-model">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai/gpt-oss-120b">
                      Llama 3.3 70B (Best)
                    </SelectItem>
                    <SelectItem value="llama-3.1-8b-instant">
                      Llama 3.1 8B (Faster)
                    </SelectItem>
                    <SelectItem value="mixtral-8x7b-32768">
                      Mixtral 8x7B
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Save Button */}
          {onSave && (
            <Button onClick={onSave} className="w-full">
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </Button>
          )}

          {/* Help Text */}
          <div className="pt-4 border-t space-y-2">
            <h4 className="font-medium text-sm">Parameter Guide:</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li><strong>Seed:</strong> Same seed = reproducible results (0 for random)</li>
              <li><strong>CFG Scale:</strong> How closely to follow prompt (7-12 recommended)</li>
              <li><strong>Steps:</strong> More steps = better quality but slower (40-60 recommended)</li>
              <li><strong>Negative Prompt:</strong> Helps avoid unwanted elements</li>
            </ul>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
