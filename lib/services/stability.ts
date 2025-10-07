import { StabilityRequest, StabilityResponse } from '../types/pipeline';

export async function generateStabilityImage(
  request: StabilityRequest,
  onProgress: (message: string) => void,
  onComplete: (response: StabilityResponse) => void,
  onError: (error: Error) => void
): Promise<void> {
  try {
    onProgress('Sending request to Stability AI...');

    const response = await fetch('/api/stability/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Stability API error: ${response.statusText}`);
    }

    onProgress('Stability AI is generating image...');

    const data = await response.json();

    onProgress('Image generation complete!');
    onComplete(data);
  } catch (error) {
    onError(error as Error);
  }
}
