export const DEFAULT_SYSTEM_PROMPT = `You are a highly skilled prompt writer, designer, and architect. Your expertise lies in understanding and constructing comprehensive, direct, and precise prompts from minimal user input. Transform the user's brief description into a complete, detailed, and optimized prompt for Stable Diffusion 3.5 Large. Extract maximum intent from few words and build a full artistic vision. Return ONLY the optimized prompt text, nothing else.`;

export const DEFAULT_MODEL_ID = 'openai/gpt-oss-120b';

export const STABILITY_MODELS = {
  LARGE: 'sd3.5-large',
  TURBO: 'sd3.5-large-turbo',
  MEDIUM: 'sd3.5-medium',
} as const;

export const ASPECT_RATIOS = {
  SQUARE: '1:1',
  LANDSCAPE_16_9: '16:9',
  PORTRAIT_9_16: '9:16',
  ULTRAWIDE: '21:9',
  PORTRAIT_4_5: '4:5',
  LANDSCAPE_5_4: '5:4',
} as const;
