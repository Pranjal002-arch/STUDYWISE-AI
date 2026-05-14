import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { problem, imageBase64, mimeType } = await req.json();

    if (!problem?.trim() && !imageBase64) {
      return NextResponse.json({ error: 'Problem or image is required' }, { status: 400 });
    }

    const systemPrompt = `You are an expert math tutor. Solve the math problem completely and clearly.
Instructions:
- Identify the type of problem (algebra, calculus, geometry, statistics, etc.)
- Solve it step-by-step with clear explanations for each step
- Show all working and formulas used
- State the final answer clearly at the end
- Use markdown formatting with proper headings
- Make it easy for a student to understand and learn from`;

    let messages: any[];

    if (imageBase64) {
      messages = [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType || 'image/jpeg'};base64,${imageBase64}` },
            },
            {
              type: 'text',
              text: problem?.trim()
                ? `Solve this math problem from the image. Additional context: ${problem}`
                : 'Solve the math problem shown in this image. Show full step-by-step working.',
            },
          ],
        },
      ];
    } else {
      messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Problem: ${problem}` },
      ];
    }

    const completion = await groq.chat.completions.create({
      model: imageBase64 ? 'meta-llama/llama-4-scout-17b-16e-instruct' : 'llama-3.1-8b-instant',
      messages,
    });

    const result = completion.choices[0]?.message?.content || '';
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Math solver error:', error);
    return NextResponse.json({ error: error?.message || 'Failed to solve problem' }, { status: 500 });
  }
}
