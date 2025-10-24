// src/ai/flows/parse-activities-from-nl.ts
'use server';
/**
 * @fileOverview Parses natural language text to extract structured activity suggestions.
 *
 * - parseActivitiesFromNL - A function that parses natural language text to suggest structured activities.
 * - ParseActivitiesInput - The input type for the parseActivitiesFromNL function.
 * - ParseActivitiesOutput - The return type for the parseActivitiesFromNL function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParseActivitiesInputSchema = z.object({
  nlText: z.string().describe('Natural language text describing the activities.'),
});
export type ParseActivitiesInput = z.infer<typeof ParseActivitiesInputSchema>;

const ParseActivitiesOutputSchema = z.object({
  activities: z.array(
    z.object({
      title: z.string().describe('The title of the activity.'),
      durationMins: z.number().nullable().describe('The duration of the activity in minutes.'),
      startAt: z.string().nullable().describe('The suggested start time of the activity (ISO format).'),
      tags: z.array(z.string()).describe('Suggested tags for the activity.'),
    })
  ).describe('A list of suggested activities.'),
});
export type ParseActivitiesOutput = z.infer<typeof ParseActivitiesOutputSchema>;

export async function parseActivitiesFromNL(input: ParseActivitiesInput): Promise<ParseActivitiesOutput> {
  return parseActivitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parseActivitiesPrompt',
  input: {schema: ParseActivitiesInputSchema},
  output: {schema: ParseActivitiesOutputSchema},
  prompt: `You are an AI assistant that extracts structured activity data from natural language text.

  Given the following text, extract a list of activities with their titles, durations (in minutes), start times (ISO format), and tags. If duration or start time cannot be determined, return null for those values.

  Text: {{{nlText}}}

  Return the activities in a JSON format that conforms to the following schema:
  ${JSON.stringify(ParseActivitiesOutputSchema.shape, null, 2)}`,
});

const parseActivitiesFlow = ai.defineFlow(
  {
    name: 'parseActivitiesFlow',
    inputSchema: ParseActivitiesInputSchema,
    outputSchema: ParseActivitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

