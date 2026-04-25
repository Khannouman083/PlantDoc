'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating detailed information about a plant disease.
 *
 * It includes:
 * - `generateDiseaseDetails`: The main function to generate the disease details.
 * - `DiseaseDetailsInput`: The input type for the `generateDiseaseDetails` function.
 * - `DiseaseDetailsOutput`: The output type for the `generateDiseaseDetails` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DiseaseDetailsInputSchema = z.object({
  diseaseName: z.string().describe('The common name of the plant disease.'),
  plantName: z.string().describe('The common name of the plant affected by the disease.'),
});
export type DiseaseDetailsInput = z.infer<typeof DiseaseDetailsInputSchema>;

const DiseaseDetailsOutputSchema = z.object({
  scientificName: z.string().describe('The scientific name of the disease pathogen.'),
  description: z.string().describe('A concise and informative description of the disease.'),
  symptoms: z.array(z.string()).describe('A list of common symptoms associated with the disease.'),
  causes: z.array(z.string()).describe('A list of typical causes or contributing factors for the disease.'),
  prevention: z.array(z.string()).describe('A list of practical prevention methods.'),
  treatments: z.array(z.string()).describe('A list of recommended treatments, including organic and chemical options.'),
});
export type DiseaseDetailsOutput = z.infer<typeof DiseaseDetailsOutputSchema>;

export async function generateDiseaseDetails(input: DiseaseDetailsInput): Promise<DiseaseDetailsOutput> {
  return generateDiseaseDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDiseaseDetailsPrompt',
  input: { schema: DiseaseDetailsInputSchema },
  output: { schema: DiseaseDetailsOutputSchema },
  prompt: `You are an expert plant pathologist and botanist. A user has identified a plant disease called "{{diseaseName}}" on their "{{plantName}}".

Your task is to provide a comprehensive, yet easy-to-understand, profile of this disease. Please provide the output in the required JSON format.

For the disease named "{{diseaseName}}", provide the following information:
1.  **scientificName**: The scientific or Latin name of the pathogen that causes the disease.
2.  **description**: A one or two-paragraph summary of the disease, its lifecycle, and how it affects plants like "{{plantName}}".
3.  **symptoms**: A bulleted list of at least 3-5 common symptoms observed on the affected plant.
4.  **causes**: A bulleted list of at least 2-4 typical causes or environmental factors that lead to this disease.
5.  **prevention**: A bulleted list of at least 3-5 scannable and actionable prevention tips.
6.  **treatments**: A bulleted list of at least 3-5 common treatment methods. Include a mix of cultural, biological, and chemical (if applicable) options.
`,
});

const generateDiseaseDetailsFlow = ai.defineFlow(
  {
    name: 'generateDiseaseDetailsFlow',
    inputSchema: DiseaseDetailsInputSchema,
    outputSchema: DiseaseDetailsOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
