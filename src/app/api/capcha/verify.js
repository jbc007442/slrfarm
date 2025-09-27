import { verifyCaptcha } from '@tokensuite/react-slider-captcha-v2-core';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Get the CAPTCHA solution from the cookie
    const captchaSolution = request.cookies.get('captcha')?.value;

    if (!captchaSolution) {
      return NextResponse.json({ error: 'No CAPTCHA solution found in cookie' }, { status: 400 });
    }

    // Parse the request body (expected to contain user input for verification)
    const body = await request.json();
    const verification = await verifyCaptcha(captchaSolution, body);

    return NextResponse.json(verification, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}