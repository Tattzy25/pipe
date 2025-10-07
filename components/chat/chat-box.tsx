'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ChatBoxType, ControlNetMode } from '@/lib/types/pipeline';
import { Send, Download } from 'lucide-react';

interface ChatBoxProps {
  type: ChatBoxType;
  title: string;
  defaultSystemPrompt: string;
  controlNetMode?: ControlNetMode;
  showControlOptions?: boolean;
}

export function ChatBox({
  type,
  title,
  defaultSystemPrompt,
  controlNetMode = 'none',
  showControlOptions = false,
}: ChatBoxProps) {
  const [userInput, setUserInput] = useState('');
  const [systemPrompt, setSystemPrompt] = useState(defaultSystemPrompt);
  const [modelId, setModelId] = useState('openai/gpt-oss-120b');
  const [logs, setLogs] = useState<string[]>([]);
  const [groqOutput, setGroqOutput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedControlNet, setSelectedControlNet] = useState<ControlNetMode>(controlNetMode);

  const addLog = (message: string) => {
    const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  const handleSend = async () => {
    if (!userInput.trim() || isProcessing) return;

    setIsProcessing(true);
    setLogs([]);
    setGroqOutput('');
    setImageUrl('');

    try {
      addLog(`INPUT: "${userInput}"`);
      addLog(`Pipeline Type: ${type}`);
      addLog(`Model: ${modelId}`);
      addLog(`ControlNet Mode: ${selectedControlNet}`);
      addLog('---');

      addLog('GROQ: Sending request...');

      const response = await fetch('/api/groq/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: modelId,
          systemPrompt: systemPrompt,
          userPrompt: userInput,
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error('Response body is not readable');

      let buffer = '';
      let fullGroqOutput = '';

      addLog('GROQ: Streaming response...');

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.trim() === '' || !line.startsWith('data: ')) continue;

          const data = line.slice(6);
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);

            if (parsed.type === 'chunk') {
              fullGroqOutput += parsed.content;
              setGroqOutput(fullGroqOutput);
            } else if (parsed.type === 'complete') {
              addLog('GROQ: Response complete');
              addLog(`GROQ OUTPUT: ${JSON.stringify(parsed.response, null, 2)}`);
              addLog('---');

              const optimizedPrompt = parsed.response.optimizedPrompt || fullGroqOutput;

              addLog('STABILITY: Preparing image generation...');
              addLog(`PROMPT TO STABILITY: "${optimizedPrompt}"`);

              const stabilityResponse = await fetch('/api/stability/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  prompt: optimizedPrompt,
                  controlNetMode: selectedControlNet,
                }),
              });

              if (!stabilityResponse.ok) {
                throw new Error(`Stability API error: ${stabilityResponse.statusText}`);
              }

              addLog('STABILITY: Generating image...');
              const stabilityData = await stabilityResponse.json();

              if (stabilityData.error) {
                throw new Error(stabilityData.error);
              }

              addLog('STABILITY: Image generation complete!');
              addLog(`Seed: ${stabilityData.seed}`);
              addLog(`Finish Reason: ${stabilityData.finishReason}`);
              addLog('---');
              addLog('PIPELINE COMPLETE ✓');

              setImageUrl(stabilityData.imageUrl);
            }
          } catch (e) {
            console.error('Error parsing SSE data:', e);
          }
        }
      }
    } catch (error) {
      addLog(`ERROR: ${error}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `generated-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <Badge variant={isProcessing ? 'default' : 'outline'}>
          {isProcessing ? 'Processing' : 'Ready'}
        </Badge>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor={`model-${type}`}>Model ID</Label>
        <Input
          id={`model-${type}`}
          value={modelId}
          onChange={(e) => setModelId(e.target.value)}
          placeholder="openai/gpt-oss-120b"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`system-${type}`}>System Prompt</Label>
        <Textarea
          id={`system-${type}`}
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows={4}
          className="font-mono text-sm"
        />
      </div>

      {showControlOptions && (
        <div className="space-y-2">
          <Label>ControlNet Mode</Label>
          <div className="flex gap-2 flex-wrap">
            {(['none', 'canny', 'depth', 'pose', 'scribble'] as ControlNetMode[]).map((mode) => (
              <Button
                key={mode}
                variant={selectedControlNet === mode ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedControlNet(mode)}
              >
                {mode}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor={`input-${type}`}>User Input</Label>
        <Textarea
          id={`input-${type}`}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Create a unique image of a lion in the city"
          rows={3}
        />
      </div>

      <Button
        onClick={handleSend}
        disabled={isProcessing || !userInput.trim()}
        className="w-full"
      >
        <Send className="mr-2 h-4 w-4" />
        {isProcessing ? 'Processing...' : 'Send'}
      </Button>

      <Separator />

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Pipeline Logs</Label>
          <ScrollArea className="h-[200px] w-full rounded border p-4">
            <div className="space-y-1 font-mono text-xs">
              {logs.map((log, index) => (
                <div key={index} className="text-muted-foreground">
                  {log}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {groqOutput && (
          <div className="space-y-2">
            <Label>Groq Live Output</Label>
            <ScrollArea className="h-[150px] w-full rounded border p-4">
              <div className="font-mono text-sm whitespace-pre-wrap">{groqOutput}</div>
            </ScrollArea>
          </div>
        )}

        {imageUrl && (
          <div className="space-y-2">
            <Label>Generated Image</Label>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Generated"
                className="w-full rounded border"
              />
              <Button
                onClick={handleDownload}
                className="absolute top-2 right-2"
                size="icon"
                variant="secondary"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
