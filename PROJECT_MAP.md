# PROJECT MAP

## 🗺️ Visual Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     BROWSER UI                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Header: Title + Theme Toggle                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐   │
│  │  Pipeline 1          │  │  Pipeline 2          │   │
│  │  No ControlNet       │  │  With ControlNet     │   │
│  │  ┌────────────────┐  │  │  ┌────────────────┐  │   │
│  │  │ Model ID       │  │  │  │ Model ID       │  │   │
│  │  │ System Prompt  │  │  │  │ System Prompt  │  │   │
│  │  │ User Input     │  │  │  │ User Input     │  │   │
│  │  │ [Send]         │  │  │  │ [Send]         │  │   │
│  │  │ ─────────────  │  │  │  │ ─────────────  │  │   │
│  │  │ Logs Viewer    │  │  │  │ Logs Viewer    │  │   │
│  │  │ Groq Output    │  │  │  │ Groq Output    │  │   │
│  │  │ Image Display  │  │  │  │ Image Display  │  │   │
│  │  └────────────────┘  │  │  └────────────────┘  │   │
│  └──────────────────────┘  └──────────────────────┘   │
│                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐   │
│  │  Pipeline 3          │  │  Pipeline 4          │   │
│  │  Conditional         │  │  Custom              │   │
│  │  ┌────────────────┐  │  │  ┌────────────────┐  │   │
│  │  │ Model ID       │  │  │  │ Model ID       │  │   │
│  │  │ System Prompt  │  │  │  │ System Prompt  │  │   │
│  │  │ User Input     │  │  │  │ User Input     │  │   │
│  │  │ [Send]         │  │  │  │ [Send]         │  │   │
│  │  │ ─────────────  │  │  │  │ ─────────────  │  │   │
│  │  │ Logs Viewer    │  │  │  │ Logs Viewer    │  │   │
│  │  │ Groq Output    │  │  │  │ Groq Output    │  │   │
│  │  │ Image Display  │  │  │  │ Image Display  │  │   │
│  │  └────────────────┘  │  │  └────────────────┘  │   │
│  └──────────────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

```
USER INPUT
    ↓
┌───────────────────────────────────────┐
│  ChatBox Component                    │
│  - Captures input                     │
│  - Manages state                      │
│  - Displays logs                      │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  /api/groq/optimize                   │
│  - Receives request                   │
│  - Calls Groq API                     │
│  - Streams response                   │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  Groq API (External)                  │
│  - Model: openai/gpt-oss-120b        │
│  - Streaming: true                    │
│  - Returns: optimized prompt          │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  ChatBox (Update)                     │
│  - Displays streamed text             │
│  - Logs progress                      │
│  - Prepares for next step             │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  /api/stability/generate              │
│  - Receives optimized prompt          │
│  - Calls Stability API                │
│  - Returns base64 image               │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  Stability API (External)             │
│  - Model: sd3.5-large                 │
│  - ControlNet: optional               │
│  - Returns: image data                │
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│  ChatBox (Final)                      │
│  - Displays image                     │
│  - Logs completion                    │
│  - Enables download                   │
└───────────────────────────────────────┘
    ↓
GENERATED IMAGE
```

## 📁 File Structure Map

```
pipe/
│
├── 📄 Configuration Files
│   ├── .env.local               ← YOUR API KEYS HERE
│   ├── .env.local.example       ← Template
│   ├── package.json             ← Dependencies
│   ├── tsconfig.json            ← TypeScript config
│   ├── next.config.ts           ← Next.js config
│   └── eslint.config.mjs        ← Linting rules
│
├── 📚 Documentation
│   ├── SUMMARY.md               ← Overview (START HERE)
│   ├── START_HERE.md            ← Quick start
│   ├── PIPELINE_README.md       ← Full docs
│   ├── CONTROLNET_GUIDE.md      ← ControlNet explained
│   ├── QUICK_REF.md             ← Quick reference
│   └── PROJECT_MAP.md           ← This file
│
├── 📱 Application
│   └── app/
│       ├── layout.tsx           ← Root layout + ThemeProvider
│       ├── page.tsx             ← Main page (4 chat boxes)
│       ├── globals.css          ← Global styles
│       │
│       └── api/                 ← API Routes
│           ├── groq/
│           │   └── optimize/
│           │       └── route.ts ← Groq streaming endpoint
│           └── stability/
│               └── generate/
│                   └── route.ts ← Stability image endpoint
│
├── 🧩 Components
│   └── components/
│       ├── chat/
│       │   └── chat-box.tsx     ← Main pipeline component
│       ├── theme/
│       │   ├── theme-provider.tsx  ← Theme context
│       │   └── theme-toggle.tsx    ← Dark/light toggle
│       ├── pipeline/            ← (Reserved for future)
│       └── ui/                  ← shadcn components
│           ├── button.tsx
│           ├── input.tsx
│           ├── textarea.tsx
│           ├── card.tsx
│           ├── badge.tsx
│           ├── scroll-area.tsx
│           ├── separator.tsx
│           ├── label.tsx
│           ├── select.tsx
│           ├── switch.tsx
│           ├── tabs.tsx
│           └── dropdown-menu.tsx
│
└── 📚 Library
    └── lib/
        ├── services/
        │   ├── groq.ts          ← Groq API client
        │   └── stability.ts     ← Stability API client
        ├── types/
        │   └── pipeline.ts      ← TypeScript types
        └── utils.ts             ← Utility functions
```

## 🔌 API Integration Map

```
┌─────────────────────────────────────────────────────────────┐
│                    YOUR APPLICATION                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  CLIENT SIDE (Browser)                                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │  components/chat/chat-box.tsx                      │    │
│  │  - User interface                                   │    │
│  │  - State management                                 │    │
│  │  - Fetch API calls                                  │    │
│  └────────────────────────────────────────────────────┘    │
│                        ↕                                     │
│  SERVER SIDE (Next.js API Routes)                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │  app/api/groq/optimize/route.ts                    │    │
│  │  - Edge runtime                                     │    │
│  │  - Streaming SSE                                    │    │
│  │  - Authorization header                             │    │
│  └────────────────────────────────────────────────────┘    │
│                        ↕                                     │
│  ┌────────────────────────────────────────────────────┐    │
│  │  app/api/stability/generate/route.ts               │    │
│  │  - Standard runtime                                 │    │
│  │  - JSON response                                    │    │
│  │  - Authorization header                             │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                        ↕                    ↕
┌──────────────────────────────┐  ┌──────────────────────────┐
│   GROQ API (External)        │  │  STABILITY AI (External) │
│   api.groq.com               │  │  api.stability.ai        │
│   - Model: gpt-oss-120b      │  │  - Model: sd3.5-large    │
│   - Streaming responses      │  │  - Image generation      │
│   - Prompt optimization      │  │  - ControlNet support    │
└──────────────────────────────┘  └──────────────────────────┘
```

## 🎨 Component Hierarchy

```
App
└── ThemeProvider
    └── Page
        ├── Header
        │   ├── Title
        │   └── ThemeToggle
        │
        └── Grid (2x2)
            ├── ChatBox (Pipeline 1)
            │   ├── ModelIdInput
            │   ├── SystemPromptTextarea
            │   ├── UserInputTextarea
            │   ├── SendButton
            │   ├── LogsViewer
            │   │   └── ScrollArea
            │   ├── GroqOutputViewer
            │   │   └── ScrollArea
            │   └── ImageDisplay
            │       └── DownloadButton
            │
            ├── ChatBox (Pipeline 2)
            │   └── [Same structure + ControlNet buttons]
            │
            ├── ChatBox (Pipeline 3)
            │   └── [Same structure + ControlNet buttons]
            │
            └── ChatBox (Pipeline 4)
                └── [Same structure + ControlNet buttons]
```

## 🚀 Request Flow Timeline

```
T+0s    User clicks "Send"
        ↓
T+0.1s  ChatBox state updated
        ↓
T+0.2s  Fetch to /api/groq/optimize
        ↓
T+0.3s  Groq API called (server-side)
        ↓
T+0.5s  Stream starts (first chunk)
        ↓
T+1-5s  Groq streaming... (real-time display)
        ↓
T+5s    Groq complete
        ↓
T+5.1s  Fetch to /api/stability/generate
        ↓
T+5.2s  Stability API called (server-side)
        ↓
T+5-60s Stability processing...
        ↓
T+60s   Image returned (base64)
        ↓
T+60.1s Image displayed in browser
        ↓
T+60.2s Download button enabled
        ↓
DONE    Pipeline complete!
```

## 🎯 State Management Map

```
ChatBox Component State
├── userInput: string
├── systemPrompt: string
├── modelId: string
├── logs: string[]
├── groqOutput: string
├── imageUrl: string
├── isProcessing: boolean
└── selectedControlNet: ControlNetMode

Flow:
1. User types → userInput updated
2. User clicks Send → isProcessing = true
3. Groq streams → groqOutput appended
4. Groq completes → logs updated
5. Stability called → logs updated
6. Image returned → imageUrl set
7. Complete → isProcessing = false
```

## 🔐 Security Map

```
Environment Variables (.env.local)
├── GROQ_API_KEY        ← Server-side only
└── STABILITY_API_KEY   ← Server-side only

API Routes (Server-side)
├── /api/groq/optimize
│   └── Uses process.env.GROQ_API_KEY
└── /api/stability/generate
    └── Uses process.env.STABILITY_API_KEY

Client-side (Browser)
└── No API keys exposed
    └── Calls internal API routes only
```

---

This map shows the complete architecture of your AI image generation pipeline.
Every component, every file, every flow - all in one visual reference.
