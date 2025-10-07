import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { prompt, aspectRatio, model } = await req.json();

    console.log('🎨 MCP Generate - Received request:', { prompt, aspectRatio, model });

    const stabilityApiKey = process.env.STABILITY_AI_API_KEY || process.env.STABILITY_API_KEY;

    console.log('🔑 API Key check:', stabilityApiKey ? '✅ Found' : '❌ Missing');

    if (!stabilityApiKey) {
      console.error('❌ Stability API key not configured');
      return NextResponse.json({ error: 'Stability API key not configured' }, { status: 500 });
    }

    const formData = new FormData();
    formData.append('prompt', prompt);
    formData.append('output_format', 'png');
    formData.append('model', model || 'sd3.5-large');
    
    // Only add aspect_ratio if provided and not default
    if (aspectRatio && aspectRatio !== '1:1') {
      formData.append('aspect_ratio', aspectRatio);
      console.log('📐 Added aspect_ratio:', aspectRatio);
    }

    console.log('📤 Sending to Stability API with:', {
      model: model || 'sd3.5-large',
      aspect_ratio: aspectRatio || '1:1',
      output_format: 'png'
    });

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
      console.error('❌ Stability API error:', {
        status: response.status,
        statusText: response.statusText,
        error: errorText
      });
      throw new Error(`Stability API error: ${response.statusText} - ${errorText}`);
    }

    console.log('✅ Stability API response OK');
    const data = await response.json();
    console.log('📦 Response data keys:', Object.keys(data));

    const imageUrl = data.image 
      ? `data:image/png;base64,${data.image}` 
      : data.artifacts?.[0]?.base64 
        ? `data:image/png;base64,${data.artifacts[0].base64}` 
        : '';
    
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
