// Discography trivia AI flow.
'use server';

/**
 * @fileOverview An AI agent that provides interesting facts and trivia about Foo Fighters' discography.
 *
 * - getDiscographyTrivia - A function that retrieves trivia about Foo Fighters albums or songs.
 * - DiscographyTriviaInput - The input type for the getDiscographyTrivia function.
 * - DiscographyTriviaOutput - The return type for the getDiscographyTrivia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiscographyTriviaInputSchema = z.object({
  query: z.string().describe('The album or song to get trivia about.'),
});
export type DiscographyTriviaInput = z.infer<typeof DiscographyTriviaInputSchema>;

const DiscographyTriviaOutputSchema = z.object({
  trivia: z.string().describe('Interesting facts and trivia about the requested album or song.'),
});
export type DiscographyTriviaOutput = z.infer<typeof DiscographyTriviaOutputSchema>;

export async function getDiscographyTrivia(input: DiscographyTriviaInput): Promise<DiscographyTriviaOutput> {
  return discographyTriviaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'discographyTriviaPrompt',
  input: {schema: DiscographyTriviaInputSchema},
  output: {schema: DiscographyTriviaOutputSchema},
  prompt: `You are an expert on the Foo Fighters' discography.

  The user will ask you for trivia about a specific album or song.
  Provide interesting and little-known facts about the album or song the user asks about.

  Query: {{{query}}}`,
});

const discographyTriviaFlow = ai.defineFlow(
  {
    name: 'discographyTriviaFlow',
    inputSchema: DiscographyTriviaInputSchema,
    outputSchema: DiscographyTriviaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
