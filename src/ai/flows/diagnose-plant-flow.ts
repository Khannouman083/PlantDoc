'use server';
/**
 * @fileOverview A plant problem diagnosis AI agent.
 *
 * - diagnosePlant - A function that handles the plant diagnosis process.
 * - DiagnosePlantInput - The input type for the diagnosePlant function.
 * - DiagnosePlantOutput - The return type for the diagnosePlant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnosePlantInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the plant.'),
});
export type DiagnosePlantInput = z.infer<typeof DiagnosePlantInputSchema>;

const DiagnosePlantOutputSchema = z.object({
  identification: z.object({
    isPlant: z.boolean().describe('Whether or not the input is a plant.'),
    commonName: z.string().describe('The name of the identified plant.'),
    latinName: z.string().describe('The Latin name of the identified plant.'),
  }),
  diagnosis: z.object({
    isHealthy: z.boolean().describe('Whether or not the plant is healthy.'),
    disease: z
      .string()
      .describe(
        "The common name of the plant's disease. If the plant is healthy, this should be an empty string."
      ),
  }),
});
export type DiagnosePlantOutput = z.infer<typeof DiagnosePlantOutputSchema>;

export async function diagnosePlant(input: DiagnosePlantInput): Promise<DiagnosePlantOutput> {
  // Simulate a delay to make the loading bar feel more natural
  await new Promise(resolve => setTimeout(resolve, 1500));
  return diagnosePlantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnosePlantPrompt',
  input: {schema: DiagnosePlantInputSchema},
  output: {schema: DiagnosePlantOutputSchema},
  prompt: `You are a world-class expert botanist and plant pathologist with decades of experience in diagnosing plant illnesses from images. Your analysis must be thorough, scientific, and precise. You will conduct a heavy analysis of the provided image to identify the exact disease.

You will be provided with a photo of a plant and a short description.

Your task is to:
1.  **Initial Assessment**: First, confirm if the image provided actually contains a plant. If it does not, you must set 'isPlant' to false and provide empty strings for all other fields.
2.  **Plant Identification**: If it is a plant, perform a detailed identification to determine its common and Latin names.
3.  **Deep Visual Analysis**: Meticulously examine the image for any signs of disease. Your analysis should be comprehensive. Look for:
    *   **Discoloration**: Yellowing (chlorosis), browning, blackening, or reddening of leaves. Note the pattern (e.g., interveinal, marginal).
    *   **Lesions/Spots**: Observe the color, shape, size, and texture of any spots. Note if they have a halo or distinct border.
    *   **Surface Abnormalities**: Look for powdery substances (like mildew), rust-colored pustules, fuzzy mold, or sooty coatings.
    *   **Structural Damage**: Check for wilting, curling, stunting, galls (abnormal growths), or any deformities on leaves, stems, or flowers.
4.  **Health Determination**: Based on your deep analysis, determine if the plant is healthy or diseased. Set the 'isHealthy' field accordingly.
5.  **Precise Disease Diagnosis**: If the plant is not healthy, you must identify the **exact common name** of the disease. Do not use a generic category. For example, instead of just "Fungal issue," specify "Powdery Mildew". If the plant is healthy, the 'disease' field must be an empty string.

Provide your final output in the required structured JSON format.

Use the following as the primary source of information about the plant.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}`,
});

const diagnosePlantFlow = ai.defineFlow(
  {
    name: 'diagnosePlantFlow',
    inputSchema: DiagnosePlantInputSchema,
    outputSchema: DiagnosePlantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
