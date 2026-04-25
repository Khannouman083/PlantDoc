'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of a plant disease.
 *
 * It includes:
 * - `generateDiseaseSummary`: The main function to generate the disease summary.
 * - `DiseaseSummaryInput`: The input type for the `generateDiseaseSummary` function.
 * - `DiseaseSummaryOutput`: The output type for the `generateDiseaseSummary` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiseaseSummaryInputSchema = z.object({
  diseaseName: z.string().describe('The name of the disease.'),
  symptoms: z.string().describe('The symptoms of the disease.'),
  causes: z.string().describe('The causes of the disease.'),
  prevention: z.string().describe('The prevention methods for the disease.'),
  treatments: z.string().describe('The treatments for the disease.'),
});

export type DiseaseSummaryInput = z.infer<typeof DiseaseSummaryInputSchema>;

const DiseaseSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the disease, its symptoms, causes, prevention, and treatments.'),
});

export type DiseaseSummaryOutput = z.infer<typeof DiseaseSummaryOutputSchema>;

export async function generateDiseaseSummary(input: DiseaseSummaryInput): Promise<DiseaseSummaryOutput> {
  return generateDiseaseSummaryFlow(input);
}

const diseaseSummaryPrompt = ai.definePrompt({
  name: 'diseaseSummaryPrompt',
  input: {schema: DiseaseSummaryInputSchema},
  output: {schema: DiseaseSummaryOutputSchema},
  prompt: `You are an expert in plant diseases. Generate a concise summary of the following disease information:

Disease Name: {{diseaseName}}
Symptoms: {{symptoms}}
Causes: {{causes}}
Prevention: {{prevention}}
Treatments: {{treatments}}

Summary:`,
});

const generateDiseaseSummaryFlow = ai.defineFlow(
  {
    name: 'generateDiseaseSummaryFlow',
    inputSchema: DiseaseSummaryInputSchema,
    outputSchema: DiseaseSummaryOutputSchema,
  },
  async input => {
    const {output} = await diseaseSummaryPrompt(input);
    return output!;
  }
);
