'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Download, Wand2, AlertCircle } from 'lucide-react';
import { listStabilityTools, callStabilityTool, extractImageUri, type MCPTool } from '@/lib/services/mcp-client';

export function AllToolsPipeline() {
  const [userInput, setUserInput] = useState('');
  const [selectedTool, setSelectedTool] = useState<string>('');
  const [availableTools, setAvailableTools] = useState<MCPTool[]>([]);
  const [toolParams, setToolParams] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingTools, setIsLoadingTools] = useState(true);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  }, []);

  const loadTools = useCallback(async () => {
    try {
      addLog('🔌 Connecting to MCP server...');
      const tools = await listStabilityTools();
      setAvailableTools(tools);
      addLog(`✅ Loaded ${tools.length} tools from Stability AI MCP`);
      setIsLoadingTools(false);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load tools';
      setError(errorMsg);
      addLog(`❌ Error: ${errorMsg}`);
      setIsLoadingTools(false);
    }
  }, [addLog]);

  // Load available tools on mount
  useEffect(() => {
    loadTools();
  }, [loadTools]);

  const handleGenerate = async () => {
    if (!selectedTool || !userInput.trim()) {
      setError('Please select a tool and provide input');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      addLog(`🎨 Using tool: ${selectedTool}`);
      addLog(`📝 Input: ${userInput}`);

      // Build tool arguments based on selected tool
      const args: Record<string, unknown> = {
        prompt: userInput,
        output_image_file_name: `${selectedTool}-${Date.now()}`,
        ...toolParams,
      };

      addLog('🚀 Calling MCP tool...');
      const result = await callStabilityTool(selectedTool, args);

      addLog('✅ Tool executed successfully');
      const imageUri = extractImageUri(result);

      if (imageUri) {
        setGeneratedImage(imageUri);
        addLog(`🖼️ Image generated: ${imageUri}`);
      } else {
        addLog('⚠️ No image URI returned');
        setError('No image was generated');
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate image';
      setError(errorMsg);
      addLog(`❌ Error: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `stability-${selectedTool}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addLog('💾 Image downloaded');
    }
  };

  if (isLoadingTools) {
    return (
      <Card className="w-full">
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin mx-auto" />
            <p className="text-muted-foreground">Connecting to MCP server...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="h-5 w-5" />
          All Stability Tools
          <Badge variant="secondary" className="ml-auto">
            {availableTools.length} Tools Available
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Tool Selection */}
        <div className="space-y-2">
          <Label htmlFor="tool-select">Select Tool</Label>
          <Select value={selectedTool} onValueChange={setSelectedTool}>
            <SelectTrigger id="tool-select">
              <SelectValue placeholder="Choose a Stability AI tool..." />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {availableTools.map((tool) => (
                <SelectItem key={tool.name} value={tool.name}>
                  <div className="flex flex-col">
                    <span className="font-medium">{tool.name}</span>
                    {tool.description && (
                      <span className="text-xs text-muted-foreground line-clamp-1">
                        {tool.description}
                      </span>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* User Input */}
        <div className="space-y-2">
          <Label htmlFor="user-input">Prompt / Description</Label>
          <Textarea
            id="user-input"
            placeholder="Describe what you want to create..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Additional Parameters */}
        {selectedTool && (
          <div className="space-y-2">
            <Label>Additional Parameters (Optional)</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="aspect-ratio">Aspect Ratio</Label>
                <Select
                  value={toolParams['aspect_ratio'] || '1:1'}
                  onValueChange={(val) =>
                    setToolParams({ ...toolParams, aspect_ratio: val })
                  }
                >
                  <SelectTrigger id="aspect-ratio">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1:1">1:1 (Square)</SelectItem>
                    <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                    <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                    <SelectItem value="21:9">21:9 (Ultrawide)</SelectItem>
                    <SelectItem value="4:5">4:5 (Portrait)</SelectItem>
                    <SelectItem value="5:4">5:4 (Landscape)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Select
                  value={toolParams['model'] || 'sd3.5-large'}
                  onValueChange={(val) => setToolParams({ ...toolParams, model: val })}
                >
                  <SelectTrigger id="model">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sd3.5-large">SD 3.5 Large (Best)</SelectItem>
                    <SelectItem value="sd3.5-large-turbo">SD 3.5 Turbo (Fast)</SelectItem>
                    <SelectItem value="sd3.5-medium">SD 3.5 Medium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="flex items-start gap-2 p-4 border border-destructive/50 rounded-md bg-destructive/10">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-destructive">Error</p>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          </div>
        )}

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          disabled={isLoading || !selectedTool || !userInput.trim()}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate with {selectedTool || 'Tool'}
            </>
          )}
        </Button>

        {/* Generated Image */}
        {generatedImage && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Generated Image</Label>
              <Button onClick={handleDownload} variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
            <div className="relative rounded-lg overflow-hidden border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={generatedImage}
                alt="Generated"
                className="w-full h-auto"
                onError={() => {
                  addLog('❌ Failed to load image');
                  setError('Failed to load generated image');
                }}
              />
            </div>
          </div>
        )}

        {/* Real-time Logs */}
        <div className="space-y-2">
          <Label>Activity Log</Label>
          <ScrollArea className="h-32 w-full rounded-md border p-4 bg-muted/50">
            <div className="space-y-1">
              {logs.map((log, index) => (
                <p key={index} className="text-xs font-mono">
                  {log}
                </p>
              ))}
              {logs.length === 0 && (
                <p className="text-xs text-muted-foreground">
                  No activity yet. Select a tool and generate an image.
                </p>
              )}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
