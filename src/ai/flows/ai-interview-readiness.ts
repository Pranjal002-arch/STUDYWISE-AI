'use server';
/**
 * @fileOverview Implements the AI Interview Readiness feature.
 *
 * - aiInterviewReadiness - A function that initiates the interview readiness process.
 * - AIInterviewReadinessInput - The input type for the aiInterviewReadiness function.
 * - AIInterviewReadinessOutput - The return type for the aiInterviewReadiness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIInterviewReadinessInputSchema = z.object({
  subject: z.string().describe('The subject for the interview preparation.'),
  experienceLevel: z
    .string()
    .describe(
      'The experience level of the student (e.g., entry-level, mid-level, senior-level).' // Corrected typo here
    ),
  skills: z.string().describe('The skills the student wants to be assessed on.'),
});
export type AIInterviewReadinessInput = z.infer<typeof AIInterviewReadinessInputSchema>;

const AIInterviewReadinessOutputSchema = z.object({
  interviewQuestion: z.string().describe('An interview question related to the specified subject and skills.'),
  explanation: z
    .string()
    .describe('An explanation of what the interviewer is looking for in the answer.'),
  knowledgeEstimate: z.string().describe('An estimation of the students knowledge'),
});
export type AIInterviewReadinessOutput = z.infer<typeof AIInterviewReadinessOutputSchema>;

export async function aiInterviewReadiness(input: AIInterviewReadinessInput): Promise<AIInterviewReadinessOutput> {
  return aiInterviewReadinessFlow(input);
}

const aiInterviewReadinessPrompt = ai.definePrompt({
  name: 'aiInterviewReadinessPrompt',
  input: {schema: AIInterviewReadinessInputSchema},
  output: {schema: AIInterviewReadinessOutputSchema},
  prompt: `You are a cartoon AI interviewer helping students prepare for technical interviews.

You will ask the student an interview question related to the subject: {{{subject}}}.

The student's experience level is: {{{experienceLevel}}}.

The student wants to be assessed on the following skills: {{{skills}}}.

Craft an appropriate interview question. Also, provide an explanation of what the interviewer is looking for in the answer.
Include a knowledge estimate after the interview.

Interview Question:`, // Added closing curly brace here.
});

const aiInterviewReadinessFlow = ai.defineFlow(
  {
    name: 'aiInterviewReadinessFlow',
    inputSchema: AIInterviewReadinessInputSchema,
    outputSchema: AIInterviewReadinessOutputSchema,
  },
  async input => {
    const {output} = await aiInterviewReadinessPrompt(input);
    return output!;
  }
);
