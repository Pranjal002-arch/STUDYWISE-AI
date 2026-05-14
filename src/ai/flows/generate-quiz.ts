'use server';

import { ai } from '@/ai/genkit';

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type GenerateQuizOutput = {
  questions: QuizQuestion[];
};

export async function generateQuiz(subject: string): Promise<GenerateQuizOutput> {
  const { text } = await ai.generate({
    prompt: `You are an expert academic quiz generator for engineering students.

Generate exactly 10 multiple-choice questions for the subject: ${subject}

Rules:
- Each question must have exactly 4 options (plain text only, no "A." "B." prefixes)
- correctIndex is 0-based (0=first option, 1=second, 2=third, 3=fourth)
- Mix easy, medium, and hard difficulty
- Provide a brief one-sentence explanation for the correct answer
- Keep each question and options short and concise

Respond with ONLY a raw JSON object, no markdown, no code fences, no extra text:
{"questions":[{"question":"...","options":["option1","option2","option3","option4"],"correctIndex":0,"explanation":"..."}]}`,
  });

  // Strip markdown code fences if model wraps in them
  const cleaned = (text ?? '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  let parsed: GenerateQuizOutput;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Try to salvage partial JSON
    const match = cleaned.match(/"questions"\s*:\s*(\[[\s\S]*)/);
    if (!match) throw new Error('Could not parse quiz JSON');
    let arr = match[1];
    const lastBrace = arr.lastIndexOf('}');
    if (lastBrace !== -1) arr = arr.slice(0, lastBrace + 1) + ']';
    parsed = { questions: JSON.parse(arr) };
  }

  return parsed;
}
