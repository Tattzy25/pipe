export interface PipelineLog {
  timestamp: string;
  message: string;
}

export interface GroqResponse {
  optimizedPrompt: string;
  useControlNet?: boolean;
}

export interface StabilityResponse {
  imageUrl: string;
  seed: number;
  finishReason: string;
  error?: string;
}

export interface PipelineState {
  isProcessing: boolean;
  logs: string[];
  imageUrl: string;
  groqOutput: string;
  error: string | null;
}
