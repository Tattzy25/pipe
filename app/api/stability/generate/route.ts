import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { prompt, controlNetMode, controlImage } = await req.json();

    const stabilityApiKey = process.env.STABILITY_API_KEY;

    if (!stabilityApiKey) {
      return NextResponse.json({ error: 'Stability API key not configured' }, { status: 500 });
    }

    const formData = new FormData();
    formData.append('prompt', prompt);
    formData.append('output_format', 'png');
    formData.append('model', 'sd3.5-large');

    if (controlNetMode && controlNetMode !== 'none' && controlImage) {
      formData.append('control_strength', '0.7');
      formData.append('mode', 'image-to-image');
      formData.append('image', controlImage);
    }

    const response = await fetch('https://api.stability.ai/v2beta/stable-image/generate/sd3', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stabilityApiKey}`,
        'Accept': 'application/json',
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Stability API error: ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();

    const imageUrl = data.image ? `data:image/png;base64,${data.image}` : data.artifacts?.[0]?.base64 ? `data:image/png;base64,${data.artifacts[0].base64}` : '';
    
    return NextResponse.json({
      imageUrl,
      seed: data.seed || data.artifacts?.[0]?.seed || 0,
      finishReason: data.finish_reason || data.artifacts?.[0]?.finishReason || 'SUCCESS',
    });
  } catch (error) {
    console.error('Stability API error:', error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
