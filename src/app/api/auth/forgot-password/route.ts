import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { connectDB } from '@/lib/db/mongoose';
import User from '@/lib/db/models/User';

// In-memory OTP store: { email -> { otp, expiresAt } }
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

export { otpStore };

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email) return NextResponse.json({ error: 'Email is required.' }, { status: 400 });

    await connectDB();
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return NextResponse.json({ error: 'No account found with this email.' }, { status: 404 });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(email.toLowerCase(), { otp, expiresAt: Date.now() + 10 * 60 * 1000 }); // 10 min expiry

    // Send email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"StudyWise" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'StudyWise — Password Reset OTP',
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:auto;background:#0d1526;color:#fff;border-radius:16px;padding:32px;border:1px solid #1e293b;">
          <div style="text-align:center;margin-bottom:24px;">
            <h1 style="font-size:24px;font-weight:900;margin:0;color:#fff;">StudyWise</h1>
            <p style="color:#64748b;font-size:13px;margin-top:4px;">AI Learning Platform</p>
          </div>
          <h2 style="font-size:18px;font-weight:700;margin-bottom:8px;">Password Reset OTP</h2>
          <p style="color:#94a3b8;font-size:14px;">Use the OTP below to reset your password. It expires in <strong style="color:#fff;">10 minutes</strong>.</p>
          <div style="text-align:center;margin:28px 0;">
            <span style="font-size:40px;font-weight:900;letter-spacing:12px;color:#3b82f6;">${otp}</span>
          </div>
          <p style="color:#64748b;font-size:12px;text-align:center;">If you didn't request this, ignore this email.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    console.error('Forgot password error:', e.message);
    return NextResponse.json({ error: 'Failed to send OTP. Please try again.' }, { status: 500 });
  }
}
