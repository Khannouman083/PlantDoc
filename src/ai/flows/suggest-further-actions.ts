'use server';

/**
 * @fileOverview Provides suggestions for further actions based on a diagnosed plant disease.
 *
 * - suggestFurtherActions - A function that suggests further actions based on the identified disease.
 * - SuggestFurtherActionsInput - The input type for the suggestFurtherActions function, including the disease name.
 * - SuggestFurtherActionsOutput - The return type for the suggestFurtherActions function, providing a list of suggested actions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFurtherActionsInputSchema = z.object({
  diseaseName: z.string().describe('The name of the identified plant disease.'),
});
export type SuggestFurtherActionsInput = z.infer<typeof SuggestFurtherActionsInputSchema>;

const SuggestFurtherActionsOutputSchema = z.object({
  suggestedActions: z
    .array(z.string())
    .describe('A list of suggested actions to take based on the identified disease.'),
});
export type SuggestFurtherActionsOutput = z.infer<typeof SuggestFurtherActionsOutputSchema>;

export async function suggestFurtherActions(input: SuggestFurtherActionsInput): Promise<SuggestFurtherActionsOutput> {
  return suggestFurtherActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFurtherActionsPrompt',
  input: {schema: SuggestFurtherActionsInputSchema},
  output: {schema: SuggestFurtherActionsOutputSchema},
  prompt: `Based on the identified plant disease: {{{diseaseName}}}, what further actions should the user take?  Provide a numbered list of actionable steps.`,
});

const suggestFurtherActionsFlow = ai.defineFlow(
  {
    name: 'suggestFurtherActionsFlow',
    inputSchema: SuggestFurtherActionsInputSchema,
    outputSchema: SuggestFurtherActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
