import { useCallback } from 'react';
import { downloadImage, createImageFilename } from './utils';

export function useImageDownload(prefix: string) {
  const handleDownload = useCallback((imageUrl: string) => {
    if (!imageUrl) return;
    const filename = createImageFilename(prefix);
    downloadImage(imageUrl, filename);
  }, [prefix]);

  return { handleDownload };
}
