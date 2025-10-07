import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';

interface GroqOutputDisplayProps {
  output: string;
  height?: string;
}

export function GroqOutputDisplay({ output, height = 'h-[150px]' }: GroqOutputDisplayProps) {
  if (!output) return null;

  return (
    <div className="space-y-2">
      <Label>Groq Live Output</Label>
      <ScrollArea className={`${height} w-full rounded border p-4 bg-muted/50`}>
        <div className="font-mono text-sm whitespace-pre-wrap">
          {output}
        </div>
      </ScrollArea>
    </div>
  );
}
