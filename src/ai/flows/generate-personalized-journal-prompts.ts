// src/ai/flows/generate-personalized-journal-prompts.ts
'use server';
/**
 * @fileOverview Generates personalized journal prompts for users based on their past entries,
 * active goals, recent activities, and current mindset.
 *
 * - generatePersonalizedJournalPrompts - A function that generates personalized journal prompts.
 * - GeneratePersonalizedJournalPromptsInput - The input type for the generatePersonalizedJournalPrompts function.
 * - GeneratePersonalizedJournalPromptsOutput - The return type for the generatePersonalizedJournalPrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedJournalPromptsInputSchema = z.object({
  reviewType: z.enum(['daily', 'weekly', 'monthly', 'sixMonthly']).describe('The type of review being conducted.'),
  timeWindow: z.string().describe('A description of the time window being considered (e.g., last 7 days).'),
  lastEntries: z.array(z.string()).describe('The user\'s last journal entries.'),
  activeTasks: z.array(z.string()).describe('The user\'s active tasks.'),
  activeGoals: z.array(z.string()).describe('The user\'s active goals.'),
  recentActivities: z.array(z.string()).describe('The user\'s recent activities.'),
  activeLifeAreas: z.array(z.string()).describe('The user\'s active life areas.'),
  tone: z.string().describe('The desired tone of the prompts (e.g., coaching, supportive, honest).'),
  promptCap: z.number().describe('The maximum number of prompts to generate.'),
});

export type GeneratePersonalizedJournalPromptsInput = z.infer<typeof GeneratePersonalizedJournalPromptsInputSchema>;

const GeneratePersonalizedJournalPromptsOutputSchema = z.object({
  prompts: z.array(z.string()).describe('An array of personalized journal prompts.'),
});

export type GeneratePersonalizedJournalPromptsOutput = z.infer<typeof GeneratePersonalizedJournalPromptsOutputSchema>;

export async function generatePersonalizedJournalPrompts(
  input: GeneratePersonalizedJournalPromptsInput
): Promise<GeneratePersonalizedJournalPromptsOutput> {
  return generatePersonalizedJournalPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedJournalPromptsPrompt',
  input: {schema: GeneratePersonalizedJournalPromptsInputSchema},
  output: {schema: GeneratePersonalizedJournalPromptsOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized journal prompts for users.

  Based on the user's review type ({reviewType}), the time window being considered ({timeWindow}),
  their last journal entries ({lastEntries}), active tasks ({activeTasks}), active goals ({activeGoals}),
  recent activities ({recentActivities}), active life areas ({activeLifeAreas}), and the desired tone ({tone}),
  generate a list of personalized journal prompts.

  The maximum number of prompts to generate is {promptCap}.

  Output the prompts as a JSON array of strings.
  `,
});

const generatePersonalizedJournalPromptsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedJournalPromptsFlow',
    inputSchema: GeneratePersonalizedJournalPromptsInputSchema,
    outputSchema: GeneratePersonalizedJournalPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
