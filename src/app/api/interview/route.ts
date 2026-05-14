import { NextRequest, NextResponse } from 'next/server';
import { genkit } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.1-8b-instant',
});

export async function POST(req: NextRequest) {
  try {
    const { type, subject, experienceLevel, skills, question, answer, history } = await req.json();

    if (type === 'question') {
      const historyText = history?.length
        ? `Previous questions asked: ${history.join(' | ')}`
        : '';

      const { text } = await ai.generate(
        `You are Shanaya, a friendly and professional AI interviewer conducting a technical interview.
Subject: ${subject}
Experience Level: ${experienceLevel}
Skills to assess: ${skills}
${historyText}

Ask ONE concise technical interview question. Do NOT repeat previous questions.
Ask a DIFFERENT question each time. Be conversational and encouraging.
Return ONLY the question, nothing else.`
      );
      return NextResponse.json({ question: text.trim() });
    }

    if (type === 'evaluate') {
      const { text } = await ai.generate(
        `You are Shanaya, a friendly AI interviewer. You asked this interview question:
"${question}"

The candidate answered: "${answer}"

Give a SHORT evaluation (2-3 sentences max):
1. What they got right
2. One thing to improve (if any)
3. A score out of 10

Be encouraging and conversational. End with a brief transition to the next question.
Return ONLY the evaluation text, nothing else.`
      );
      return NextResponse.json({ feedback: text.trim() });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (error: any) {
    console.error('Interview API error:', error);
    return NextResponse.json({ error: error?.message || 'Failed' }, { status: 500 });
  }
}
