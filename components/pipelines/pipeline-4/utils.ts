import { ControlNetMode } from '@/lib/types/pipeline';

export function addTimestamp(message: string): string {
  const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
  return `[${timestamp}] ${message}`;
}

export function createLogEntry(message: string): string {
  return addTimestamp(message);
}

export function parseGroqResponse(fullOutput: string) {
  try {
    return JSON.parse(fullOutput);
  } catch {
    return {
      optimizedPrompt: fullOutput,
      useControlNet: false,
      controlNetMode: 'none',
    };
  }
}

export const CONTROLNET_MODES: ControlNetMode[] = ['none', 'canny', 'depth', 'pose', 'scribble'];

export function customLogic(input: string): Record<string, unknown> {
  return {
    processed: input,
    timestamp: Date.now(),
  };
}
