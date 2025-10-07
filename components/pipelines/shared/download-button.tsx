import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface DownloadButtonProps {
  imageUrl: string;
  filename: string;
  onDownloadComplete?: () => void;
}

export function DownloadButton({ imageUrl, filename, onDownloadComplete }: DownloadButtonProps) {
  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (onDownloadComplete) {
      onDownloadComplete();
    }
  };

  return (
    <Button
      onClick={handleDownload}
      className="absolute top-2 right-2"
      size="icon"
      variant="secondary"
      disabled={!imageUrl}
    >
      <Download className="h-4 w-4" />
    </Button>
  );
}
