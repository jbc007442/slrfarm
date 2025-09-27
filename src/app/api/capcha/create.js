import { createCaptcha } from '@tokensuite/react-slider-captcha-v2-core';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    // Generate CAPTCHA
    const resp = await createCaptcha();
    // Set the CAPTCHA solution in a cookie
    const response = NextResponse.json({ data: resp.data }, { status: 200 });
    response.cookies.set('captcha', resp.solution, {
      httpOnly: true, // Ensures cookie is not accessible via JavaScript
      secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
      sameSite: 'strict', // Prevents CSRF attacks
      maxAge: 3600, // Cookie expires in 1 hour (adjust as needed)
      path: '/', // Cookie available across the site
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}