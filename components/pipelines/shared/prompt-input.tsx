import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
}

export function PromptInput({
  value,
  onChange,
  label = 'User Input',
  placeholder = 'Describe what you want to create...',
  rows = 3,
  disabled = false,
}: PromptInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="prompt-input">{label}</Label>
      <Textarea
        id="prompt-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className="resize-none"
      />
    </div>
  );
}
