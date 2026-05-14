import { NextRequest, NextResponse } from 'next/server';
import { genkit } from 'genkit';
import { groq } from 'genkitx-groq';

const ai = genkit({
  plugins: [groq({ apiKey: process.env.GROQ_API_KEY })],
  model: 'groq/llama-3.3-70b-versatile',
});

export async function POST(req: NextRequest) {
  try {
    const { topic, slideCount = 10, tone = 'professional' } = await req.json();
    if (!topic?.trim()) return NextResponse.json({ error: 'Topic is required' }, { status: 400 });

    const { text } = await ai.generate(
      `You are a world-class presentation designer like Gamma AI. Create a ${slideCount}-slide ${tone} presentation on: "${topic}".

Return ONLY a valid JSON array of exactly ${slideCount} slide objects. No markdown, no explanation, no extra text — just the raw JSON array.

Each slide object must have ALL of these fields:

{
  "slideNumber": number,
  "type": one of ["cover", "bullets", "two-column", "quote", "stats", "image-focus", "timeline", "conclusion"],
  "title": string — punchy, max 8 words,
  "subtitle": string — for cover: 1 compelling sentence summarizing the topic. For others: a short supporting line (1 sentence),
  "body": string — 2-3 rich, informative sentences that deeply explain the slide topic. Must be substantive and educational,
  "bullets": string[] — exactly 4 bullet points, each a complete informative sentence (max 15 words each). Always populate this even for non-bullet slides,
  "leftColumn": { "heading": string, "points": string[] with 3 items } — for two-column slides only, else null,
  "rightColumn": { "heading": string, "points": string[] with 3 items } — for two-column slides only, else null,
  "quote": string — for quote slides: a real, powerful, relevant quote (attributed). For others: "",
  "quoteAuthor": string — full name and title of quote author. For others: "",
  "stats": array of exactly 3 objects: { "value": string, "label": string, "description": string } — for stats slides use real impressive statistics. For others: [],
  "timelineItems": array of 5 objects: { "year": string, "event": string (1 sentence) } — for timeline slides. For others: [],
  "imageKeyword": string — a specific, descriptive Unsplash search keyword for a relevant image (e.g. "artificial intelligence neural network", "climate change melting glacier"). Always provide this,
  "emoji": string — 1 highly relevant emoji,
  "accentColor": one of ["violet", "rose", "cyan", "amber", "emerald", "orange", "blue", "pink"],
  "tag": string — 2-3 word category label for this slide
}

STRICT RULES:
1. Slide 1 MUST be type "cover" with a compelling subtitle and strong body
2. Slide ${slideCount} MUST be type "conclusion" with actionable takeaways in bullets
3. Distribute types: use each type at least once across the ${slideCount} slides
4. Every "body" field must be genuinely informative — no filler, no vague sentences
5. Every "bullets" array must have exactly 4 real, specific, factual points
6. Stats must use real-world data with actual numbers (percentages, billions, years, etc.)
7. imageKeyword must be specific enough to return a relevant Unsplash photo
8. Make the presentation tell a coherent story from start to finish
9. Tone: ${tone} — adjust vocabulary and depth accordingly

Topic: "${topic}"`
    );

    const cleaned = text.replace(/```json|```/g, '').trim();
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']');
    const slides = JSON.parse(cleaned.slice(start, end + 1));

    return NextResponse.json({ slides });
  } catch (error: any) {
    console.error('Presentation API error:', error);
    return NextResponse.json({ error: error?.message || 'Failed to generate' }, { status: 500 });
  }
}
