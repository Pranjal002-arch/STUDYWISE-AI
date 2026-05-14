import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import Progress from '@/lib/db/models/Progress';

// GET /api/progress?userId=xxx
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const userId = req.nextUrl.searchParams.get('userId');
    if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 });

    const progress = await Progress.findOne({ userId });
    if (!progress) return NextResponse.json({ subjects: [] });

    return NextResponse.json({ subjects: progress.subjects });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
  }
}

// POST /api/progress  — body: { userId, subjects }
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { userId, subjects } = await req.json();
    if (!userId || !subjects) return NextResponse.json({ error: 'userId and subjects required' }, { status: 400 });

    const progress = await Progress.findOneAndUpdate(
      { userId },
      { subjects, updatedAt: new Date() },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, progress });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}
