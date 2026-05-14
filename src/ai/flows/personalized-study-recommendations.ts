'use server';

/**
 * @fileOverview Provides personalized study recommendations based on student performance and subject selections.
 *
 * - getPersonalizedRecommendations - A function that returns personalized study recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  performanceData: z
    .string()
    .describe(
      'A stringified JSON object containing the student performance data for each subject. The keys are the subject names, and the values are the performance scores (0-100).' 
    ),
  selectedSubjects: z
    .array(z.string())
    .describe('An array of subject names that the student has selected.'),
  currentSubject: z
    .string()
    .describe('The name of the subject the student is currently studying.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('An array of study recommendations for the student.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI study advisor. Based on the student's performance data, selected subjects, and current subject, you will provide personalized study recommendations.

Student Performance Data: {{{performanceData}}}
Selected Subjects: {{#each selectedSubjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Current Subject: {{{currentSubject}}}

Provide a list of 5-7 concise study recommendations (topic names only, 2-4 words each), and explain your reasoning. Recommendations should be specific topics or areas to focus on within the selected subjects that are highly relevant to the student's current needs.`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error) {
      console.error('Failed to generate personalized recommendations:', error);
      return {
        recommendations: [
          'Review core concepts',
          'Practice basic problems',
          'Summarize latest lessons',
          'Organize study materials',
          'Take a short break'
        ],
        reasoning: 'AI flow encountered an issue. Providing general study recommendations based on best practices.'
      };
    }
  }
);
