import { NextRequest, NextResponse } from 'next/server';
import { genkit } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.1-8b-instant',
});

export async function POST(req: NextRequest) {
  try {
    const { code, language, mode } = await req.json();

    if (!code?.trim()) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

    const prompts: Record<string, string> = {
      explain: `You are an expert code reviewer. Explain the following ${language} code in simple terms.
Break it down section by section. Use markdown formatting.

\`\`\`${language}
${code}
\`\`\`

Provide:
1. **Overview** – what the code does in one paragraph
2. **Line-by-line / block-by-block breakdown**
3. **Key concepts used**`,

      review: `You are a senior software engineer. Review the following ${language} code for quality, bugs, and improvements.

\`\`\`${language}
${code}
\`\`\`

Provide:
1. **Overall Assessment**
2. **Bugs / Issues** (if any)
3. **Code Quality** (readability, structure)
4. **Performance Concerns** (if any)
5. **Suggestions for Improvement** with corrected code snippets where relevant`,

      complexity: `Analyze the time and space complexity of the following ${language} code.

\`\`\`${language}
${code}
\`\`\`

Provide:
1. **Time Complexity** – Big O notation with explanation
2. **Space Complexity** – Big O notation with explanation
3. **Bottlenecks** – identify the most expensive operations
4. **Optimization Tips** – how to improve complexity if possible`,
    };

    const { text } = await ai.generate(prompts[mode] || prompts.explain);
    return NextResponse.json({ result: text });
  } catch (error: any) {
    console.error('Code examiner error:', error);
    return NextResponse.json({ error: error?.message || 'Failed to examine code' }, { status: 500 });
  }
}
