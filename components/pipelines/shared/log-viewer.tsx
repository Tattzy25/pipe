import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';

interface LogViewerProps {
  logs: string[];
  height?: string;
}

export function LogViewer({ logs, height = 'h-[200px]' }: LogViewerProps) {
  return (
    <div className="space-y-2">
      <Label>Pipeline Logs</Label>
      <ScrollArea className={`${height} w-full rounded border p-4 bg-muted/50`}>
        <div className="space-y-1 font-mono text-xs">
          {logs.length === 0 ? (
            <div className="text-muted-foreground">
              No activity yet. Waiting for input...
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="text-muted-foreground">
                {log}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
