# AI Image Generation Pipeline

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   STABILITY_API_KEY=your_stability_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

## Project Structure

```
pipe/
├── app/
│   ├── api/
│   │   ├── groq/
│   │   │   └── optimize/
│   │   │       └── route.ts          # Groq streaming API endpoint
│   │   └── stability/
│   │       └── generate/
│   │           └── route.ts          # Stability image generation endpoint
│   ├── layout.tsx                    # Root layout with ThemeProvider
│   └── page.tsx                      # Main page with 4 chat boxes
├── components/
│   ├── chat/
│   │   └── chat-box.tsx              # Modular chat box component
│   ├── pipeline/                     # Reserved for future pipeline components
│   ├── theme/
│   │   ├── theme-provider.tsx        # Dark/Light mode provider
│   │   └── theme-toggle.tsx          # Theme toggle button
│   └── ui/                           # shadcn components
├── lib/
│   ├── services/
│   │   ├── groq.ts                   # Groq service functions
│   │   └── stability.ts              # Stability service functions
│   ├── types/
│   │   └── pipeline.ts               # TypeScript type definitions
│   └── utils.ts                      # Utility functions
└── .env.local.example                # Environment variables template
```

## Features

### 4 Pipeline Types

1. **Pipeline 1: No ControlNet**
   - Direct prompt optimization
   - No structural guidance
   - Pure Stable Diffusion generation

2. **Pipeline 2: With ControlNet**
   - Always uses ControlNet
   - Selectable mode: canny, depth, pose, scribble
   - Structured image generation

3. **Pipeline 3: Conditional ControlNet**
   - AI decides whether to use ControlNet
   - Based on prompt analysis
   - Shows reasoning for the decision

4. **Pipeline 4: Custom**
   - Fully configurable
   - Editable system prompts
   - All ControlNet options available
   - Reserved for custom logic

### Real-time Monitoring

- Live streaming of Groq responses
- Detailed pipeline logs with timestamps
- Step-by-step visibility of the entire process
- Error tracking and logging

### Features

- ✅ Dark/Light mode toggle
- ✅ Model ID switching (default: openai/gpt-oss-120b)
- ✅ Editable system prompts for each pipeline
- ✅ Real-time Groq streaming
- ✅ Stability AI integration
- ✅ Image download functionality
- ✅ Modular architecture
- ✅ No authentication
- ✅ No fallbacks
- ✅ No demos or placeholders

## API Keys Required

- **Groq API Key**: Get from https://console.groq.com
- **Stability API Key**: Get from https://platform.stability.ai

## Notes

- All API calls are server-side for security
- Logs are client-side only (not persisted)
- Images are returned as base64 data URLs
- No user authentication required
- Designed for single-user local development
