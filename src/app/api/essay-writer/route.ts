import { NextRequest, NextResponse } from 'next/server';
import { genkit } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.1-8b-instant',
});

export async function POST(req: NextRequest) {
  try {
    const { topic, mode, text } = await req.json();

    const prompts: Record<string, string> = {
      full: `Write a well-structured, detailed essay on the following topic. Use markdown formatting with headings, paragraphs, and a conclusion. Include an introduction, body paragraphs, and a conclusion. Add relevant citations/references at the end in APA format.\n\nTopic: ${topic}`,
      outline: `Create a detailed essay outline and a compelling introduction paragraph for the following topic. Use markdown formatting.\n\nTopic: ${topic}`,
      grammar: `Fix all grammar and spelling mistakes in the following text. Return the corrected version with a brief summary of changes made.\n\nText:\n${text}`,
      improve: `Improve the sentence structure and vocabulary of the following text to make it more academic and compelling. Return the improved version.\n\nText:\n${text}`,
      citations: `Add relevant APA-style citations and a references section to the following essay text. Insert inline citations where appropriate.\n\nText:\n${text}`,
    };

    if (!prompts[mode]) {
      return NextResponse.json({ error: 'Invalid mode' }, { status: 400 });
    }

    const { text: result } = await ai.generate(prompts[mode]);
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error('Essay writer error:', error);
    return NextResponse.json({ error: error?.message || 'Failed to generate essay' }, { status: 500 });
  }
}
