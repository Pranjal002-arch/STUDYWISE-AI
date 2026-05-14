import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db/mongoose';
import User from '@/lib/db/models/User';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log('Register body:', body);
    const { name, email, password } = body;

    if (!name || !email || !password)
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });

    if (password.length < 6)
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });

    console.log('Connecting to DB...');
    await connectDB();
    console.log('DB connected');

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing)
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });

    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({ name: name.trim(), email: email.toLowerCase(), password: hashedPassword });
    console.log('User created successfully');

    return NextResponse.json({ success: true, message: 'Account created successfully.' }, { status: 201 });
  } catch (err: any) {
    console.error('Register error full:', err?.message, err?.stack);
    return NextResponse.json({ error: err?.message || 'Registration failed. Please try again.' }, { status: 500 });
  }
}
