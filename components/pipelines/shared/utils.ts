// Utility function to create log entries with timestamps
export function createLogEntry(message: string): string {
  const timestamp = new Date().toLocaleTimeString();
  return `[${timestamp}] ${message}`;
}

// Utility to format image filename
export function createImageFilename(prefix: string): string {
  return `${prefix}-${Date.now()}.png`;
}

// Utility to download image
export function downloadImage(imageUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
