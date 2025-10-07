export type ControlNetMode = 'none' | 'canny' | 'depth' | 'pose' | 'scribble';

export type ChatBoxType = 'no-control' | 'with-control' | 'conditional' | 'custom';

export interface PipelineLog {
  id: string;
  timestamp: number;
  stage: 'input' | 'groq-processing' | 'groq-response' | 'stability-request' | 'stability-processing' | 'stability-response' | 'complete' | 'error';
  message: string;
  data?: Record<string, unknown>;
}

export interface GroqRequest {
  model: string;
  systemPrompt: string;
  userPrompt: string;
}

export interface GroqResponse {
  optimizedPrompt: string;
  useControlNet: boolean;
  controlNetMode?: ControlNetMode;
  reasoning?: string;
}

export interface StabilityRequest {
  prompt: string;
  controlNetMode?: ControlNetMode;
  controlImage?: string;
}

export interface StabilityResponse {
  imageUrl: string;
  seed: number;
  finishReason: string;
}

export interface PipelineState {
  chatBoxType: ChatBoxType;
  logs: PipelineLog[];
  groqRequest?: GroqRequest;
  groqResponse?: GroqResponse;
  stabilityRequest?: StabilityRequest;
  stabilityResponse?: StabilityResponse;
  isProcessing: boolean;
  error?: string;
}
