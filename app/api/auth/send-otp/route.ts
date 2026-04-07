import { NextRequest, NextResponse } from 'next/server';

const otpStore = new Map<string, { otp: string; expiresAt: number; isSignUp: boolean }>();

export async function POST(request: NextRequest) {
  try {
    const { email, isSignUp } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + (parseInt(process.env.OTP_EXPIRY_MINUTES || '3') * 60 * 1000);

    otpStore.set(email, { otp, expiresAt, isSignUp });

    console.log(`OTP for ${email}: ${otp}`);

    return NextResponse.json({ message: 'OTP sent successfully', testOTP: process.env.NODE_ENV === 'development' ? otp : undefined });
  } catch (error) {
    console.error('Error sending OTP:', error);
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({ otpStore: Object.fromEntries(otpStore) }, { status: 200 });
}
