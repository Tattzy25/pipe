import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface SystemPromptInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  rows?: number;
  disabled?: boolean;
}

export function SystemPromptInput({
  value,
  onChange,
  label = 'System Prompt',
  rows = 4,
  disabled = false,
}: SystemPromptInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="system-prompt">{label}</Label>
      <Textarea
        id="system-prompt"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        disabled={disabled}
        className="font-mono text-sm"
      />
    </div>
  );
}
