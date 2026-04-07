import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const otpStore = new Map<string, { otp: string; expiresAt: number; isSignUp: boolean }>();
const userStore = new Map<string, any>();

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
    }

    const storedOTP = otpStore.get(email);

    if (!storedOTP) {
      return NextResponse.json({ error: 'No OTP found for this email' }, { status: 400 });
    }

    if (Date.now() > storedOTP.expiresAt) {
      otpStore.delete(email);
      return NextResponse.json({ error: 'OTP has expired' }, { status: 400 });
    }

    if (storedOTP.otp !== otp) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
    }

    otpStore.delete(email);

    const token = crypto.randomBytes(32).toString('hex');
    const userId = crypto.randomUUID();

    const user = {
      id: userId,
      email,
      role: 'user',
    };

    userStore.set(token, user);
    userStore.set(userId, user);

    return NextResponse.json({
      token,
      userId,
      role: 'user',
      message: 'OTP verified successfully',
    });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return NextResponse.json({ error: 'Failed to verify OTP' }, { status: 500 });
  }
}
