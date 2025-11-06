'use server';

/**
 * @fileOverview This file implements the AI-powered link suggestion tool.
 *
 * The tool suggests relevant links based on the user's profile and content to maximize audience engagement.
 *
 * @exports {
 *   suggestRelevantLinks: (input: SuggestRelevantLinksInput) => Promise<SuggestRelevantLinksOutput>;
 *   SuggestRelevantLinksInput: type
 *   SuggestRelevantLinksOutput: type
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantLinksInputSchema = z.object({
  profileDescription: z
    .string()
    .describe('A detailed description of the user profile and their content.'),
  recentContent: z
    .string()
    .describe('The user\'s recently posted content or a summary thereof.'),
  userGoals: z
    .string()
    .describe('The user\'s goals and objectives for their online presence.'),
  exampleLinks: z
    .string()
    .optional()
    .describe(
      'Example of links that are helpful for the model to learn from. List URL and the reason why it is helpful.'
    ),
});
export type SuggestRelevantLinksInput = z.infer<typeof SuggestRelevantLinksInputSchema>;

const SuggestedLinkSchema = z.object({
  url: z.string().url().describe('The URL of the suggested link.'),
  reason: z
    .string()
    .describe('The detailed reasoning why this link is relevant and helpful for the user.'),
  expectedEngagementIncrease: z
    .string()
    .describe('The expected engagement increase from this link.'),
});

const SuggestRelevantLinksOutputSchema = z.array(SuggestedLinkSchema).describe(
  'An array of suggested links with reasoning for each.'
);
export type SuggestRelevantLinksOutput = z.infer<typeof SuggestRelevantLinksOutputSchema>;

async function suggestRelevantLinks(input: SuggestRelevantLinksInput): Promise<SuggestRelevantLinksOutput> {
  return suggestRelevantLinksFlow(input);
}

const suggestRelevantLinksPrompt = ai.definePrompt({
  name: 'suggestRelevantLinksPrompt',
  input: {schema: SuggestRelevantLinksInputSchema},
  output: {schema: SuggestRelevantLinksOutputSchema},
  prompt: `You are an AI-powered tool that suggests relevant links to maximize audience engagement.

  Based on the user's profile description, recent content, and goals, suggest links that would be most relevant and helpful.

  Profile Description: {{{profileDescription}}}
  Recent Content: {{{recentContent}}}
  User Goals: {{{userGoals}}}
  Example Links: {{{exampleLinks}}}

  Consider these factors when suggesting links:
  - Relevance to the user's profile and content
  - Potential to drive engagement and traffic
  - Alignment with the user's goals and objectives

  For each suggested link, provide a detailed reasoning why it is relevant and how it can help the user achieve their goals.
  Also, include the expected engagement increase from this link.

  Format your output as a JSON array of objects, where each object represents a suggested link and includes the URL, reason, and expectedEngagementIncrease.
  `,
});

const suggestRelevantLinksFlow = ai.defineFlow(
  {
    name: 'suggestRelevantLinksFlow',
    inputSchema: SuggestRelevantLinksInputSchema,
    outputSchema: SuggestRelevantLinksOutputSchema,
  },
  async input => {
    const {output} = await suggestRelevantLinksPrompt(input);
    return output!;
  }
);

export {suggestRelevantLinks, SuggestRelevantLinksInput, SuggestRelevantLinksOutput};
