import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { userInput, model = 'openai/gpt-oss-120b' } = await req.json();

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'system',
            content: `You are a content safety checker and prompt optimizer for image generation.

1. Check if the input contains:
   - Gang-related content
   - Child exploitation
   - Inappropriate sexual content
   - Violence or gore
   - Hate speech

2. If unsafe, respond with: {"safe": false, "reason": "brief reason"}

3. If safe, optimize the prompt for Stable Diffusion 3.5 and respond with: {"safe": true, "optimizedPrompt": "detailed optimized prompt"}

Be strict on safety but helpful on prompt optimization.`,
          },
          {
            role: 'user',
            content: userInput,
          },
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      throw new Error('Groq API request failed');
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';

    let result;
    try {
      result = JSON.parse(content);
    } catch {
      // If not JSON, assume it's safe and use as-is
      result = {
        safe: true,
        optimizedPrompt: content || userInput,
      };
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error('Groq safety check error:', error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
