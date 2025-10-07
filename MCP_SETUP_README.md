# 🚀 MCP Stability AI Pipeline

## Architecture Overview

```
User Input → MCP Client → MCP Server (Stability AI) → Display Image
```

**No Groq needed!** The MCP server handles everything directly.

---

## 🎯 What You Get

### **All Tools Pipeline (New!)**
- **15 Stability AI tools** in one interface
- **Dynamic tool selection** from dropdown
- **Real-time logging** for transparency
- **All models:** SD 3.5 Large, Turbo, Medium

### Available Tools:
1. **generate-image** - Core model (3 credits/$0.03)
2. **generate-image-sd35** - SD 3.5 Large (6.5 credits/$0.065)
3. **generate-image-core** - Core model
4. **generate-image-ultra** - Ultra quality (8 credits)
5. **remove-background** - Remove image background (2 credits)
6. **upscale-fast** - Fast 4x upscale (1 credit)
7. **upscale-creative** - Creative upscale (25 credits)
8. **search-and-replace** - Edit objects in images (4 credits)
9. **outpaint** - Extend images (4 credits)
10. **control-sketch** - Sketch to image (3 credits)
11. **control-structure** - ControlNet structure (3 credits)
12. **control-style** - Style transfer (3 credits)
13. **search-and-recolor** - Change colors (5 credits)
14. **replace-background-and-relight** - Change background
15. **list-resources** - List generated images

---

## 🛠️ Setup Instructions

### Step 1: Start the MCP Server

**Option A: PowerShell (Recommended)**
```powershell
.\start-mcp-server.ps1
```

**Option B: Command Prompt**
```cmd
start-mcp-server.bat
```

**Option C: Manual**
```powershell
$env:STABILITY_AI_API_KEY="sk-8bwjPwrpNAdyQTo8PQlPEoFaDHwbCFLtKRNoRAIAF2lO7aKj"
$env:IMAGE_STORAGE_DIRECTORY="C:\Users\relay\Downloads\gen\pipe\public\generated-images"
npx -y mcp-server-stability-ai --sse
```

You should see:
```
stability-ai MCP Server running on SSE at http://localhost:3020
```

### Step 2: Start Your Next.js App

In a **separate terminal**:
```bash
pnpm dev
```

### Step 3: Open the App

Navigate to: **http://localhost:3000**

---

## 📦 How It Works

### **The New "All Tools" Pipeline:**

1. **Select a Tool** - Choose from 15 available tools
2. **Enter Your Prompt** - Describe what you want
3. **Configure Parameters** (Optional):
   - Aspect ratio (1:1, 16:9, 9:16, etc.)
   - Model (SD 3.5 Large, Turbo, Medium)
4. **Generate** - MCP handles everything
5. **Download** - Save your generated image

### **Real-Time Logs Show:**
- 🔌 MCP server connection
- 🎨 Tool being used
- 📝 Your input prompt
- 🚀 API call progress
- ✅ Success status
- 🖼️ Generated image URI
- ❌ Any errors

---

## 🎨 Example Use Cases

### **Tattoo Design**
```
Tool: generate-image-sd35
Prompt: "Majestic lion wearing ornate crown, black and white linework"
Aspect Ratio: 1:1
Model: sd3.5-large
```

### **Background Removal**
```
Tool: remove-background
Upload: [product image]
```

### **Image Upscaling**
```
Tool: upscale-fast
Upload: [low-res image]
```

### **Style Transfer**
```
Tool: control-structure
Upload: [reference image]
Prompt: "Transform to watercolor style"
```

---

## 🔧 Technical Details

### **MCP Client** (`lib/services/mcp-client.ts`)
- Connects to local MCP server
- Lists available tools dynamically
- Calls tools with parameters
- Extracts image URIs from responses

### **MCP Server** (External NPM Package)
- Handles all Stability AI API calls
- Manages file storage
- Provides 15 tools
- Returns image URIs

### **Pipeline Component** (`pipeline-all-tools.tsx`)
- UI for tool selection
- Parameter configuration
- Real-time logging
- Image display & download

---

## 💡 Benefits Over Direct API

### **What You DON'T Need:**
❌ Manual FormData construction  
❌ Base64 encoding/decoding  
❌ Custom error handling per endpoint  
❌ File storage logic  
❌ API route creation  
❌ Multiple fetch calls  

### **What You GET:**
✅ 15 tools automatically  
✅ File management handled  
✅ Error handling built-in  
✅ Image storage automatic  
✅ Type-safe client  
✅ One interface for everything  

---

## 🚨 Troubleshooting

### "Failed to connect to MCP server"
- Make sure MCP server is running: `.\start-mcp-server.ps1`
- Check it's on port 3020: http://localhost:3020/sse
- Verify API key is set in environment

### "Tool list is empty"
- Restart MCP server
- Check console for errors
- Verify Stability AI API key is valid

### "Image failed to load"
- Check `public/generated-images` folder exists
- Verify MCP server has write permissions
- Check image URI in logs

---

## 🎯 Next Steps

Want to add Groq for content safety? Easy:

```typescript
// Before calling MCP tool
const safetyCheck = await groq.validate(userInput);
if (!safetyCheck.safe) {
  return { error: safetyCheck.reason };
}

// Then call MCP
const result = await callStabilityTool(toolName, params);
```

This gives you:
- Content validation (no gang symbols, NSFW, etc.)
- Prompt enhancement
- Context understanding
- Smart tool selection

But for now, you have **direct access to all 15 Stability AI tools!** 🎉

---

## 📝 Credits

- **MCP Server:** [tadasant/mcp-server-stability-ai](https://github.com/tadasant/mcp-server-stability-ai)
- **Stability AI:** [platform.stability.ai](https://platform.stability.ai)
- **Model Context Protocol:** [modelcontextprotocol.io](https://modelcontextprotocol.io)
