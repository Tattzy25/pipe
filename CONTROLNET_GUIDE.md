# ControlNet Integration Guide

## What is ControlNet?

ControlNet is a neural network structure that allows you to guide image generation with additional inputs like edges, depth maps, poses, or sketches.

## ControlNet Modes in This Pipeline

### 1. `none`
- Standard text-to-image generation
- No structural guidance
- Pure prompt-based generation

### 2. `canny` (Edge Detection)
- Uses edge-detected images as guidance
- Good for: maintaining structure, architectural images, line art
- Example: "Create a building with specific architectural lines"

### 3. `depth` (Depth Map)
- Uses depth information to guide generation
- Good for: 3D scenes, maintaining spatial relationships
- Example: "A landscape with mountains in background, lake in foreground"

### 4. `pose` (Human Pose)
- Uses human pose detection
- Good for: character generation, specific body positions
- Example: "A person in a yoga pose"

### 5. `scribble` (Sketch-based)
- Uses rough sketches as guidance
- Good for: quick ideation, loose structural control
- Example: "A scene based on my rough sketch"

## How Each Pipeline Uses ControlNet

### Pipeline 1: No ControlNet
```
User Input → Groq Optimization → Stability (text-to-image)
```
- Always uses `none`
- Pure prompt-based generation
- Fastest, most creative freedom

### Pipeline 2: With ControlNet
```
User Input → Groq Optimization → Stability (ControlNet enabled)
```
- Always uses ControlNet
- You select the mode (canny, depth, pose, scribble)
- Groq knows to optimize for structural elements
- More controlled output

### Pipeline 3: Conditional ControlNet
```
User Input → Groq Analysis → Decision → Stability
```
- Groq decides whether ControlNet is needed
- Analyzes prompt for structural requirements
- Automatically chooses best ControlNet mode
- Shows reasoning in logs

### Pipeline 4: Custom
```
User Input → [Your Custom Logic] → Stability
```
- Fully configurable
- You can modify:
  - System prompts
  - ControlNet selection logic
  - Any parameters
- Reserved for experimentation

## Real-World Examples

### Example 1: Simple Scene (Pipeline 1 - No ControlNet)
**Input:** "A lion in a city"
**Groq Output:** "Photorealistic lion walking through modern city streets, golden hour lighting, shallow depth of field, 8k, detailed fur texture"
**ControlNet:** None
**Result:** Creative interpretation

### Example 2: Architectural Design (Pipeline 2 - Canny)
**Input:** "A modern house with clean lines"
**Groq Output:** "Modern minimalist house, sharp geometric edges, glass and concrete, architectural photography, professional, detailed"
**ControlNet:** Canny (edge detection)
**Result:** Maintains structural lines

### Example 3: Character Pose (Pipeline 2 - Pose)
**Input:** "A warrior in battle stance"
**Groq Output:** "Epic warrior in dynamic battle pose, detailed armor, dramatic lighting, cinematic"
**ControlNet:** Pose
**Result:** Specific pose maintained

### Example 4: Smart Decision (Pipeline 3 - Conditional)
**Input:** "Abstract colorful painting"
**Groq Decision:** No ControlNet needed (no structural requirements)
**Reasoning:** "Abstract art benefits from freedom, no structural guidance needed"

**Input:** "A building with symmetrical facade"
**Groq Decision:** Use Canny ControlNet
**Reasoning:** "Symmetry requires edge control for architectural precision"

## Customizing Pipeline 4

Pipeline 4 is completely open for your experimentation. Here's what you can do:

1. **Modify System Prompt** to change Groq's behavior
2. **Add custom logic** for ControlNet selection
3. **Combine multiple ControlNet modes** (if Stability supports it)
4. **Add pre-processing steps** before Groq
5. **Add post-processing** after Stability

Example custom system prompt:
```
"You are a specialized prompt engineer for [your specific use case].
Analyze the input and optimize it for [your requirements].
Return JSON with optimizedPrompt, useControlNet, controlNetMode, and your reasoning."
```

## Tips for Best Results

1. **No ControlNet:** Use for creative, artistic, or abstract prompts
2. **Canny:** Use when you need precise edges, architecture, or line art
3. **Depth:** Use for scenes with clear foreground/background
4. **Pose:** Use for human/character generation
5. **Scribble:** Use for loose structural guidance

6. **System Prompt Tuning:** Adjust system prompts to get better Groq optimizations
7. **Watch the Logs:** Real-time logs show exactly what's happening
8. **Experiment:** Use Pipeline 4 to test different approaches

## Current Limitations

- ControlNet requires reference images (currently using text-to-image endpoint)
- To use full ControlNet features, you'd need to upload reference images
- Current implementation is set up for the pipeline structure
- You can extend this by adding image upload functionality to Pipeline 4

## Next Steps for ControlNet Enhancement

If you want full ControlNet support:

1. Add image upload component
2. Send uploaded image to Stability API
3. Enable image-to-image with ControlNet
4. This would give you true ControlNet control

The current implementation is ready for this extension in Pipeline 4!
