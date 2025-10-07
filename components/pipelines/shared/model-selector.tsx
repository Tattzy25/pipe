import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface ModelSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
}

export function ModelSelector({
  value,
  onChange,
  label = 'Model ID',
  disabled = false,
}: ModelSelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="model-id">{label}</Label>
      <Input
        id="model-id"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="openai/gpt-oss-120b"
        disabled={disabled}
      />
    </div>
  );
}
