'use server';

/**
 * @fileOverview An AI chatbot for answering student questions about specific subjects.
 *
 * - askQuestion - A function that handles the question answering process.
 * - AskQuestionInput - The input type for the askQuestion function.
 * - AskQuestionOutput - The return type for the askQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskQuestionInputSchema = z.object({
  subject: z.string().describe('The subject the question is about.'),
  question: z.string().describe('The question to ask about the subject.'),
});
export type AskQuestionInput = z.infer<typeof AskQuestionInputSchema>;

const AskQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AskQuestionOutput = z.infer<typeof AskQuestionOutputSchema>;

export async function askQuestion(input: AskQuestionInput): Promise<AskQuestionOutput> {
  return askQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askQuestionPrompt',
  input: {schema: AskQuestionInputSchema},
  output: {schema: AskQuestionOutputSchema},
  prompt: `You are a helpful, expert AI academic tutor. You can answer questions about ANY subject.
  
  If a subject is provided (Subject: {{{subject}}}), focus your answer on that context. 
  If the question is general or about a different subject, provide a comprehensive and accurate academic answer regardless.
  
  Question: {{{question}}}
  
  Provide a clear, educational, and encouraging response. Use markdown for better formatting (bolding, lists, etc.) if appropriate.
  
  Answer:`,
});

const askQuestionFlow = ai.defineFlow(
  {
    name: 'askQuestionFlow',
    inputSchema: AskQuestionInputSchema,
    outputSchema: AskQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
