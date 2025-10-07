import { GroqRequest, GroqResponse } from '../types/pipeline';

export async function streamGroqOptimization(
  request: GroqRequest,
  onChunk: (chunk: string) => void,
  onComplete: (response: GroqResponse) => void,
  onError: (error: Error) => void
): Promise<void> {
  try {
    const response = await fetch('/api/groq/optimize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('Response body is not readable');
    }

    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.trim() === '') continue;
        if (!line.startsWith('data: ')) continue;

        const data = line.slice(6);
        if (data === '[DONE]') continue;

        try {
          const parsed = JSON.parse(data);

          if (parsed.type === 'chunk') {
            onChunk(parsed.content);
          } else if (parsed.type === 'complete') {
            onComplete(parsed.response);
          }
        } catch (e) {
          console.error('Error parsing SSE data:', e);
        }
      }
    }
  } catch (error) {
    onError(error as Error);
  }
}
