import { NextRequest, NextResponse } from 'next/server';
import { genkit } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.1-8b-instant',
});

export async function POST(req: NextRequest) {
  try {
    const { currentSubject, semesterSubjects } = await req.json();

    if (!currentSubject) {
      return NextResponse.json({ error: 'currentSubject is required' }, { status: 400 });
    }

    const { text } = await ai.generate(
      `You are an AI study advisor for engineering students.

The student is currently studying: "${currentSubject}"
Other subjects this semester: ${semesterSubjects?.join(', ') || 'N/A'}

Respond with ONLY a raw JSON object, no markdown, no code blocks, no explanation:
{"recommendations":["Topic 1","Topic 2","Topic 3","Topic 4","Topic 5","Topic 6"],"reasoning":"One sentence explaining why these topics matter."}

Rules:
- recommendations must be exactly 6 specific topic names from "${currentSubject}" (2-5 words each)
- reasoning must be one concise sentence
- Output ONLY the JSON object, nothing else`
    );

    // Extract JSON from response robustly
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found in response');

    const cleaned = jsonMatch[0]
      .replace(/[\u0000-\u001F\u007F]/g, ' ') // remove control chars
      .replace(/,\s*]/g, ']')                  // fix trailing commas in arrays
      .replace(/,\s*}/g, '}');                 // fix trailing commas in objects

    const parsed = JSON.parse(cleaned);

    // Validate shape
    if (!Array.isArray(parsed.recommendations) || typeof parsed.reasoning !== 'string') {
      throw new Error('Invalid response shape');
    }

    return NextResponse.json(parsed);
  } catch (error: any) {
    console.error('Recommendations API error:', error);
    // Return a safe fallback instead of an error so the UI doesn't break
    return NextResponse.json({
      recommendations: [
        'Core Concepts Review',
        'Problem Solving Practice',
        'Previous Year Questions',
        'Formula Revision',
        'Numerical Examples',
        'Exam Preparation',
      ],
      reasoning: 'These foundational topics will help you build a strong understanding of the subject.',
    });
  }
}
