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
    const parsed = JSON.parse(fullOutput);
    return {
      optimizedPrompt: parsed.optimizedPrompt || fullOutput,
      useControlNet: parsed.useControlNet || false,
      controlNetMode: parsed.controlNetMode || 'none',
      reasoning: parsed.reasoning || '',
    };
  } catch {
    return {
      optimizedPrompt: fullOutput,
      useControlNet: false,
      controlNetMode: 'none' as ControlNetMode,
      reasoning: 'Could not parse JSON response',
    };
  }
}

export const CONTROLNET_MODES: ControlNetMode[] = ['none', 'canny', 'depth', 'pose', 'scribble'];
