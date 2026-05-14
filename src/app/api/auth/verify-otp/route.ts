import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db/mongoose';
import User from '@/lib/db/models/User';
import { otpStore } from '../forgot-password/route';

export async function POST(req: NextRequest) {
  try {
    const { email, otp, newPassword } = await req.json();

    if (!email || !otp || !newPassword)
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });

    if (newPassword.length < 6)
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });

    const record = otpStore.get(email.toLowerCase());
    if (!record) return NextResponse.json({ error: 'OTP not found. Please request a new one.' }, { status: 400 });
    if (Date.now() > record.expiresAt) {
      otpStore.delete(email.toLowerCase());
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
    }
    if (record.otp !== otp.trim())
      return NextResponse.json({ error: 'Invalid OTP. Please try again.' }, { status: 400 });

    // OTP valid — update password
    await connectDB();
    const hashed = await bcrypt.hash(newPassword, 10);
    await User.updateOne({ email: email.toLowerCase() }, { password: hashed });
    otpStore.delete(email.toLowerCase());

    return NextResponse.json({ success: true });
  } catch (e: any) {
    console.error('Verify OTP error:', e.message);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
