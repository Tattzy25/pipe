'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Send, Download, Wand2, Copy, Check } from 'lucide-react';
import { MCPSettingsPanel, type MCPSettings } from '@/components/pipelines/shared/mcp-settings-panel';

export default function MCPPage() {
  const [userInput, setUserInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState('');
  const [copiedLogs, setCopiedLogs] = useState(false);
  const [settings, setSettings] = useState<MCPSettings>({
    aspectRatio: '1:1',
    model: 'sd3.5-large',
    negativePrompt: '',
    seed: '0',
    cfgScale: '7',
    steps: '50',
    useGroqSafety: true,
    groqModel: 'openai/gpt-oss-120b',
    outputFormat: 'png',
  });

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  const handleSend = async () => {
    if (!userInput.trim() || isProcessing) return;

    setIsProcessing(true);
    setLogs([]);
    setImageUrl('');

    try {
      addLog(`📝 Input: "${userInput}"`);
      
      let finalPrompt = userInput;

      // Step 1: Groq safety check + prompt optimization (if enabled)
      if (settings.useGroqSafety) {
        addLog('🔍 Checking content safety with Groq...');
        
        const groqResponse = await fetch('/api/mcp/groq-safety', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            userInput,
            model: settings.groqModel,
          }),
        });

        if (!groqResponse.ok) {
          throw new Error('Groq safety check failed');
        }

        const groqData = await groqResponse.json();

        if (!groqData.safe) {
          addLog(`❌ Content blocked: ${groqData.reason}`);
          throw new Error(groqData.reason);
        }

        addLog('✅ Content is safe');
        addLog(`✨ Optimized prompt: "${groqData.optimizedPrompt}"`);
        finalPrompt = groqData.optimizedPrompt;
      } else {
        addLog('ℹ️ Groq safety check disabled, using direct prompt');
      }

      // Step 2: Send to Stability AI
      addLog('🎨 Sending to Stability AI...');
      addLog(`⚙️ Model: ${settings.model}`);
      addLog(`⚙️ Aspect Ratio: ${settings.aspectRatio}`);
      addLog(`⚙️ Output Format: png`);
      addLog(`📤 Payload: { prompt, aspectRatio: "${settings.aspectRatio}", model: "${settings.model}" }`);

      const mcpResponse = await fetch('/api/mcp/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: finalPrompt,
          aspectRatio: settings.aspectRatio,
          model: settings.model,
        }),
      });

      addLog(`📥 Response status: ${mcpResponse.status} ${mcpResponse.statusText}`);

      if (!mcpResponse.ok) {
        const errorData = await mcpResponse.json().catch(() => ({ error: 'Unknown error' }));
        addLog(`❌ HTTP Error: ${mcpResponse.status}`);
        addLog(`❌ Error details: ${JSON.stringify(errorData, null, 2)}`);
        throw new Error(`MCP generation failed: ${errorData.error || mcpResponse.statusText}`);
      }

      const mcpData = await mcpResponse.json();
      addLog(`📦 Response received with keys: ${Object.keys(mcpData).join(', ')}`);

      if (mcpData.error) {
        addLog(`❌ Stability API Error: ${mcpData.error}`);
        if (mcpData.details) addLog(`ℹ️ Details: ${mcpData.details}`);
        throw new Error(mcpData.error);
      }

      addLog('✅ Image generated successfully!');
      if (mcpData.seed) addLog(`🎲 Seed used: ${mcpData.seed}`);
      if (mcpData.finishReason) addLog(`✅ Finish reason: ${mcpData.finishReason}`);
      addLog(`🖼️ Image ready for download`);
      setImageUrl(mcpData.imageUrl);
      addLog('🎉 COMPLETE!');

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      addLog(`❌ ERROR: ${errorMessage}`);
      if (error instanceof Error && error.stack) {
        addLog(`📍 Stack trace (first 200 chars): ${error.stack.substring(0, 200)}`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `mcp-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addLog('💾 Downloaded image');
  };

  const handleCopyLogs = async () => {
    const logsText = logs.join('\n');
    await navigator.clipboard.writeText(logsText);
    setCopiedLogs(true);
    setTimeout(() => setCopiedLogs(false), 2000);
  };

  return (
    <div className="container mx-auto p-8 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">MCP Pipeline</h1>
        <p className="text-muted-foreground">
          Simple: You → Groq (safety) → MCP → Stability → Image
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Settings Panel */}
        <MCPSettingsPanel
          settings={settings}
          onChange={setSettings}
          onSave={() => {
            addLog('💾 Settings saved');
            // Could save to localStorage here
          }}
        />

        {/* Main Generation Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5" />
              Generate Image
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
          {/* Input */}
          <div className="space-y-2">
            <Label htmlFor="input">What do you want to create?</Label>
            <Textarea
              id="input"
              placeholder="Type something simple like 'lion' or 'sunset over mountains'..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Send Button */}
          <Button
            onClick={handleSend}
            disabled={isProcessing || !userInput.trim()}
            className="w-full"
            size="lg"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Generate Image
              </>
            )}
          </Button>

          {/* Logs */}
          {logs.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Activity Log</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyLogs}
                  className="h-7 text-xs"
                >
                  {copiedLogs ? (
                    <>
                      <Check className="mr-1 h-3 w-3" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-3 w-3" />
                      Copy Logs
                    </>
                  )}
                </Button>
              </div>
              <ScrollArea className="h-32 w-full rounded border p-4 bg-muted/50">
                <div className="space-y-1 font-mono text-xs">
                  {logs.map((log, i) => (
                    <div key={i}>{log}</div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>

        {/* Generated Image Card - Separate Card Below */}
        {imageUrl && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Generated Image</CardTitle>
                <Button onClick={handleDownload} variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download Image
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Generated"
                  className="w-full h-auto"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
