import { NextRequest, NextResponse } from 'next/server';
import { genkit, MessageData } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.1-8b-instant',
});

const SYSTEM_PROMPT = `You are StudyWise AI — a dedicated, expert academic tutor for university students.

Your personality:
- Encouraging, patient, and clear
- Break down complex topics into simple steps
- Use analogies and real-world examples
- Celebrate student progress and curiosity

Your capabilities:
- Answer questions on any academic subject with depth and accuracy
- Explain concepts from basics to advanced level based on student needs
- Provide step-by-step solutions for math, coding, and problem-solving
- Suggest study strategies, mnemonics, and memory techniques
- Give practice questions and quiz the student when asked
- Summarize topics concisely when requested

Formatting rules:
- Use markdown: **bold** for key terms, bullet lists for steps, code blocks for code
- Keep answers focused and structured
- End with a follow-up question or tip to encourage deeper learning`;

export async function POST(req: NextRequest) {
  try {
    const { subject, question, history = [] } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const subjectContext = subject && subject !== 'General'
      ? `The student is asking about the topic: **${subject}**. Answer specifically about this topic.\n\n`
      : '';

    const messages: MessageData[] = [
      ...history.map((m: { role: 'user' | 'bot'; content: string }) => ({
        role: m.role === 'bot' ? 'model' : 'user' as 'model' | 'user',
        content: [{ text: m.content }],
      })),
      {
        role: 'user' as const,
        content: [{ text: subjectContext + question }],
      },
    ];

    const { text } = await ai.generate({
      system: SYSTEM_PROMPT,
      messages,
    });

    return NextResponse.json({ answer: text });
  } catch (error: any) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to get response' },
      { status: 500 }
    );
  }
}
