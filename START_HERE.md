# NEXT STEPS - READ THIS FIRST

## 1. Add Your API Keys
Open `.env.local` and add your API keys:
```
GROQ_API_KEY=your_actual_groq_key
STABILITY_API_KEY=your_actual_stability_key
```

## 2. Install Dependencies (if needed)
The dev server might be running but if you need to restart:
```bash
npm install
```

## 3. The dev server should already be running at:
http://localhost:3000

If not, run:
```bash
npm run dev
```

## What You Have Now

### 4 Chat Boxes (2x2 Grid Layout)
Each with:
- Model ID input (default: openai/gpt-oss-120b)
- System prompt editor
- User input field
- Send button
- Real-time logs
- Groq streaming output
- Generated image display
- Download button

### Pipeline Types:
1. **No ControlNet** - Direct generation
2. **With ControlNet** - Always uses ControlNet (selectable mode)
3. **Conditional** - AI decides when to use ControlNet
4. **Custom** - Fully configurable for your experiments

### Dark/Light Mode Toggle
Top right corner - switch themes anytime

## How It Works

1. Type your prompt (e.g., "Create a unique image of a lion in the city")
2. Click Send
3. Watch real-time logs as:
   - Groq receives and processes
   - AI streams its thinking
   - Optimized prompt is generated
   - Stability AI receives the prompt
   - Image is generated
4. Download the image when done

## Architecture Highlights

- **Zero fallbacks** - Everything is real API calls
- **Zero demos** - All functional code
- **Zero auth** - Just you, direct access
- **Extremely modular** - Each service/component isolated
- **Real-time streaming** - See everything as it happens
- **Full control** - Edit system prompts, model IDs, everything

## File Structure
All organized in:
- `/app/api/` - API routes
- `/components/` - UI components
- `/lib/services/` - API service functions
- `/lib/types/` - TypeScript types

Check `PIPELINE_README.md` for detailed documentation.
