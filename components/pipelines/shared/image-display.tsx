import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface ImageDisplayProps {
  imageUrl: string;
  onDownload: () => void;
  altText?: string;
}

export function ImageDisplay({ imageUrl, onDownload, altText = 'Generated' }: ImageDisplayProps) {
  if (!imageUrl) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label>Generated Image</Label>
        <Button onClick={onDownload} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
      </div>
      <div className="relative rounded border overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={altText}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
