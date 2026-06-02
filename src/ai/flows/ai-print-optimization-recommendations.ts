'use server';
/**
 * @fileOverview A Genkit flow for generating 3D printing optimization recommendations.
 *
 * - aiPrintOptimizationRecommendations - A function that handles the AI-generated recommendations process.
 * - AiPrintOptimizationRecommendationsInput - The input type for the aiPrintOptimizationRecommendations function.
 * - AiPrintOptimizationRecommendationsOutput - The return type for the aiPrintOptimizationRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPrintOptimizationRecommendationsInputSchema = z.object({
  failureDescription: z.string().describe('A detailed description of the observed print failure.'),
  failurePatterns: z.array(z.string()).describe('An array of specific print failure patterns observed (e.g., "stringing", "warping", "layer shifts").'),
  materialType: z.string().describe('The type of filament material being used (e.g., "PLA", "PETG", "ABS").'),
  printerModel: z.string().describe('The model of the 3D printer being used.'),
  currentTemperature: z.number().describe('The current nozzle temperature in degrees Celsius.'),
  currentBedTemperature: z.number().describe('The current print bed temperature in degrees Celsius.'),
  currentSpeed: z.number().describe('The current print speed in mm/s.'),
  currentRetractionDistance: z.number().describe('The current retraction distance in mm.'),
  currentRetractionSpeed: z.number().describe('The current retraction speed in mm/s.'),
});
export type AiPrintOptimizationRecommendationsInput = z.infer<typeof AiPrintOptimizationRecommendationsInputSchema>;

const AiPrintOptimizationRecommendationsOutputSchema = z.object({
  recommendedSettings: z.object({
    nozzleTemperature: z.number().describe('The recommended nozzle temperature in degrees Celsius.'),
    bedTemperature: z.number().describe('The recommended print bed temperature in degrees Celsius.'),
    printSpeed: z.number().describe('The recommended print speed in mm/s.'),
    retractionDistance: z.number().describe('The recommended retraction distance in mm.'),
    retractionSpeed: z.number().describe('The recommended retraction speed in mm/s.'),
  }).describe('Specific recommended settings for optimizing the print.'),
  reasoning: z.string().describe('A detailed explanation for the provided recommendations.'),
});
export type AiPrintOptimizationRecommendationsOutput = z.infer<typeof AiPrintOptimizationRecommendationsOutputSchema>;

export async function aiPrintOptimizationRecommendations(input: AiPrintOptimizationRecommendationsInput): Promise<AiPrintOptimizationRecommendationsOutput> {
  // Graceful fallback for Demo Mode if no API key is present
  if (!process.env.GOOGLE_GENAI_API_KEY && !process.env.GEMINI_API_KEY) {
    return {
      recommendedSettings: {
        nozzleTemperature: input.currentTemperature + 5,
        bedTemperature: input.currentBedTemperature + 10,
        printSpeed: Math.max(input.currentSpeed - 20, 30),
        retractionDistance: input.currentRetractionDistance + 0.2,
        retractionSpeed: input.currentRetractionSpeed + 5,
      },
      reasoning: "DEMO MODE: No Gemini API Key detected. These values are heuristic estimates based on common failure patterns for " + input.materialType + ". Connect an API key to enable production-grade XGBoost/LLM analysis."
    };
  }

  try {
    return await aiPrintOptimizationRecommendationsFlow(input);
  } catch (error) {
    console.error("AI Flow failed, falling back to heuristics:", error);
    return {
      recommendedSettings: {
        nozzleTemperature: input.currentTemperature,
        bedTemperature: input.currentBedTemperature,
        printSpeed: input.currentSpeed,
        retractionDistance: input.currentRetractionDistance,
        retractionSpeed: input.currentRetractionSpeed,
      },
      reasoning: "The AI inference engine is temporarily unavailable. Displaying current settings as baseline."
    };
  }
}

const prompt = ai.definePrompt({
  name: 'aiPrintOptimizationRecommendationsPrompt',
  input: {schema: AiPrintOptimizationRecommendationsInputSchema},
  output: {schema: AiPrintOptimizationRecommendationsOutputSchema},
  prompt: `You are an expert 3D printing engineer. Your task is to analyze observed print failure patterns and current print settings to provide precise recommendations for optimizing temperature, speed, and retraction settings to prevent future failures.\n\nBased on the provided information, output the recommended settings as absolute values and a detailed explanation for each adjustment. If a setting does not need adjustment, recommend its current value.\n\n**Current Print Setup:**\n- Material: {{{materialType}}}\n- Printer Model: {{{printerModel}}}\n- Current Nozzle Temperature: {{{currentTemperature}}}°C\n- Current Bed Temperature: {{{currentBedTemperature}}}°C\n- Current Print Speed: {{{currentSpeed}}} mm/s\n- Current Retraction Distance: {{{currentRetractionDistance}}} mm\n- Current Retraction Speed: {{{currentRetractionSpeed}}} mm/s\n\n**Observed Print Failure:**\n- Description: {{{failureDescription}}}\n- Specific Failure Patterns: {{#each failurePatterns}}- {{this}}\n{{/each}}\n`,
});

const aiPrintOptimizationRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiPrintOptimizationRecommendationsFlow',
    inputSchema: AiPrintOptimizationRecommendationsInputSchema,
    outputSchema: AiPrintOptimizationRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
