import { NextRequest, NextResponse } from 'next/server';
import { generateQuiz } from '@/ai/flows/generate-quiz';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { subject } = await req.json();
    if (!subject) return NextResponse.json({ error: 'Subject required' }, { status: 400 });
    const data = await generateQuiz(subject);
    return NextResponse.json(data);
  } catch (e) {
    console.error('Quiz generation error:', e);
    return NextResponse.json({ error: 'Failed to generate quiz', detail: String(e) }, { status: 500 });
  }
}
