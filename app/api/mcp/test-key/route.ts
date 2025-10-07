import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const stabilityApiKey = process.env.STABILITY_API_KEY;
    
    if (!stabilityApiKey) {
      return NextResponse.json({ 
        error: 'STABILITY_API_KEY not found in environment variables',
        status: 'missing_key'
      }, { status: 500 });
    }

    // Test the API key by fetching account info
    const response = await fetch('https://api.stability.ai/v1/user/account', {
      headers: {
        'Authorization': `Bearer ${stabilityApiKey}`,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({
        error: 'API key is invalid or expired',
        status: 'invalid_key',
        details: errorText,
        statusCode: response.status,
      }, { status: 401 });
    }

    const data = await response.json();

    return NextResponse.json({
      status: 'valid',
      message: 'API key is working!',
      email: data.email || 'N/A',
      credits: data.credits || 0,
      organizationId: data.id || 'N/A',
    });

  } catch (error) {
    return NextResponse.json({
      error: String(error),
      status: 'error'
    }, { status: 500 });
  }
}
