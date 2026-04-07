import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

const userStore = new Map<string, any>();

export async function POST(request: NextRequest) {
  try {
    const { email, fullName, phone, password } = await request.json();

    if (!email || !fullName || !phone || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const token = crypto.randomBytes(32).toString('hex');
    const userId = crypto.randomUUID();

    const user = {
      id: userId,
      email,
      fullName,
      phone,
      password: crypto.createHash('sha256').update(password).digest('hex'),
      role: 'user',
      createdAt: new Date(),
    };

    userStore.set(token, user);
    userStore.set(userId, user);

    return NextResponse.json({
      token,
      userId,
      role: 'user',
      message: 'Account created successfully',
    });
  } catch (error) {
    console.error('Error completing signup:', error);
    return NextResponse.json(
      { error: 'Failed to complete signup' },
      { status: 500 }
    );
  }
}
