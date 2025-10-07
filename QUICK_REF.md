# ⚡ QUICK REFERENCE

## Add API Keys (DO THIS FIRST!)
```bash
# Edit: .env.local
GROQ_API_KEY=gsk_...
STABILITY_API_KEY=sk-...
```

## Default Model
```
openai/gpt-oss-120b
```

## ControlNet Modes
- `none` - No control (pure text-to-image)
- `canny` - Edge detection (architecture, lines)
- `depth` - Depth maps (3D scenes)
- `pose` - Human poses (characters)
- `scribble` - Sketch-based (loose control)

## System Prompt Template
```
You are an expert prompt engineer.
Transform: [user input]
Into: [detailed prompt]
Return: {
  "optimizedPrompt": "...",
  "useControlNet": true/false,
  "controlNetMode": "canny|depth|pose|scribble|none",
  "reasoning": "..."
}
```

## Typical Flow
```
User: "lion in city"
  ↓
Groq: Optimizes prompt
  ↓
Stability: Generates image
  ↓
You: Download & use
```

## Log Stages
1. `INPUT` - Your request received
2. `GROQ: Sending` - API call initiated
3. `GROQ: Streaming` - Real-time thinking
4. `GROQ: Complete` - Optimization done
5. `STABILITY: Preparing` - Setup image gen
6. `STABILITY: Generating` - Creating image
7. `STABILITY: Complete` - Image ready
8. `PIPELINE COMPLETE` - Done!

## API Endpoints (Internal)
- `/api/groq/optimize` - Streaming prompt optimization
- `/api/stability/generate` - Image generation

## Key Components
- `ChatBox` - Main pipeline interface
- `ThemeToggle` - Dark/light switch
- `ThemeProvider` - Theme context

## Services
- `lib/services/groq.ts` - Groq streaming
- `lib/services/stability.ts` - Image generation

## Types
- `PipelineLog` - Log entries
- `GroqRequest` - Groq API input
- `GroqResponse` - Groq API output
- `StabilityRequest` - Stability API input
- `StabilityResponse` - Stability API output

## Customization Points
1. **Model ID** - Change per chat box
2. **System Prompt** - Tune Groq behavior
3. **ControlNet Mode** - Visual structure control
4. **Pipeline 4** - Full custom logic

## Common Issues
- **No output?** → Check API keys in `.env.local`
- **Error logs?** → Check API key validity
- **Slow response?** → Normal for image generation (30-60s)
- **Dark mode?** → Click sun/moon icon top right

## Performance
- Groq: ~2-5 seconds (streaming)
- Stability: ~30-60 seconds (image gen)
- Total: ~40-70 seconds per generation

## Costs (Approximate)
- Groq: ~$0.001-0.01 per request
- Stability: ~$0.03-0.08 per image
- **Total per image: ~$0.04-0.09**

## Development
```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run start   # Production server
```

## URLs
- Local: http://localhost:3000
- Network: http://192.168.0.46:3000

## Files to Edit
- `.env.local` - API keys
- `app/page.tsx` - Main layout
- `components/chat/chat-box.tsx` - Pipeline logic
- `lib/services/*.ts` - API integration

## Files to Read
- `SUMMARY.md` - Overview
- `PIPELINE_README.md` - Full docs
- `CONTROLNET_GUIDE.md` - ControlNet details
- `START_HERE.md` - Quick start

---
Built with Next.js 15 + shadcn/ui + TypeScript
Zero fallbacks. Zero demos. Zero auth.
100% functional. 100% modular.
