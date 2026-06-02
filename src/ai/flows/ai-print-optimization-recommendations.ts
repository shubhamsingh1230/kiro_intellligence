'use server';
/**
 * @fileOverview A high-fidelity Genkit flow for 3D printing failure analysis and optimization.
 *
 * - aiPrintOptimizationRecommendations - Handles the engineering-grade recommendation process.
 * - AiPrintOptimizationRecommendationsInput - Input type including printer and material telemetry.
 * - AiPrintOptimizationRecommendationsOutput - Output type with classification, confidence, and physical fixtures.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPrintOptimizationRecommendationsInputSchema = z.object({
  failureDescription: z.string().describe('A detailed description of the observed print failure.'),
  failurePatterns: z.array(z.string()).describe('Specific print failure patterns observed (e.g., "stringing", "warping", "layer shifts").'),
  materialType: z.string().describe('The type of filament material being used (e.g., "PLA", "PETG", "ABS", "ASA", "TPU").'),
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
  }).describe('Corrective parameters synthesized for this specific material/printer profile.'),
  analysis: z.object({
    failureClassification: z.string().describe('The technical engineering domain of the failure (e.g., "Rheological Thermal Instability").'),
    confidenceScore: z.number().min(0).max(1).describe('The model probability score for the proposed correction (0-1).'),
    featureImportance: z.record(z.number()).describe('Contribution weight of each input parameter to the final diagnosis (0-1).'),
    riskLevel: z.enum(['Low', 'Medium', 'High']).describe('Probability of subsequent failure if settings remain uncorrected.'),
    riskFactors: z.object({
      thermal: z.number().describe('Thermal stability risk (0-100)'),
      mechanical: z.number().describe('Mechanical/Kinematic risk (0-100)'),
      structural: z.number().describe('Inter-layer structural risk (0-100)'),
    }).describe('Decomposed risk vectors for deeper engineering analysis.'),
    suggestedFixtures: z.array(z.string()).describe('Specific physical/mechanical adjustments recommended (e.g., "Apply PEI adhesive", "Tighten Y-axis belt").'),
  }).describe('Deep analytical insights from the inference engine.'),
  reasoning: z.string().describe('An engineering-first explanation based on polymer science and kinematics.'),
});
export type AiPrintOptimizationRecommendationsOutput = z.infer<typeof AiPrintOptimizationRecommendationsOutputSchema>;

export async function aiPrintOptimizationRecommendations(input: AiPrintOptimizationRecommendationsInput): Promise<AiPrintOptimizationRecommendationsOutput> {
  // Enhanced Demo Heuristics for cases where API key is missing
  if (!process.env.GOOGLE_GENAI_API_KEY && !process.env.GEMINI_API_KEY) {
    const isThermalIssue = input.failurePatterns.some(p => ['warping', 'corner lifting', 'delamination'].includes(p.toLowerCase()));
    const isExtrusionIssue = input.failurePatterns.some(p => ['stringing', 'blobs', 'under-extrusion'].includes(p.toLowerCase()));

    return {
      recommendedSettings: {
        nozzleTemperature: input.currentTemperature + (isExtrusionIssue ? 5 : 0),
        bedTemperature: input.currentBedTemperature + (isThermalIssue ? 10 : 0),
        printSpeed: Math.max(input.currentSpeed - 20, 30),
        retractionDistance: input.currentRetractionDistance + (isExtrusionIssue ? 0.2 : 0),
        retractionSpeed: input.currentRetractionSpeed + (isExtrusionIssue ? 5 : 0),
      },
      analysis: {
        failureClassification: isThermalIssue ? "Thermal Gradient Stress" : "Rheological Extrusion Anomaly",
        confidenceScore: 0.89,
        featureImportance: {
          "Thermal Profile": 0.45,
          "Extrusion Velocity": 0.35,
          "Retraction Logic": 0.15,
          "Material Humidity": 0.05
        },
        riskLevel: isThermalIssue ? "High" : "Medium",
        riskFactors: {
          thermal: isThermalIssue ? 85 : 20,
          mechanical: isExtrusionIssue ? 70 : 15,
          structural: (isThermalIssue || isExtrusionIssue) ? 60 : 10
        },
        suggestedFixtures: isThermalIssue 
          ? ["Apply PEI Surface Adhesive", "Enable Enclosure Heater", "Check Bed Leveling Mesh"] 
          : ["Cold Pull Nozzle Cleaning", "Adjust Extruder Tensioner", "Dry Filament at 55°C for 4h"]
      },
      reasoning: "DEMO MODE: Heuristic inference suggests a " + (isThermalIssue ? "thermal" : "flow") + " mismatch for " + input.materialType + ". The model identifies a critical delta between glass transition temperature and current bed emissivity."
    };
  }

  try {
    return await aiPrintOptimizationRecommendationsFlow(input);
  } catch (error) {
    console.error("AI Inference Error:", error);
    throw error;
  }
}

const prompt = ai.definePrompt({
  name: 'aiPrintOptimizationRecommendationsPrompt',
  input: {schema: AiPrintOptimizationRecommendationsInputSchema},
  output: {schema: AiPrintOptimizationRecommendationsOutputSchema},
  prompt: `You are a Lead Additive Manufacturing Engineer at a high-performance production facility. Your specialty is Polymer Science and Failure Mode and Effects Analysis (FMEA).

Analyze the following print telemetry for the {{{materialType}}} material on a {{{printerModel}}} hardware profile.

**Engineering Context:**
- **Nozzle:** {{{currentTemperature}}}°C
- **Bed:** {{{currentBedTemperature}}}°C
- **Velocity:** {{{currentSpeed}}} mm/s
- **Retraction:** {{{currentRetractionDistance}}} mm @ {{{currentRetractionSpeed}}} mm/s
- **Observed Failures:** {{#each failurePatterns}}{{this}}, {{/each}}
- **Technician Note:** {{{failureDescription}}}

**Your Mission:**
1. Classify the failure into a specific engineering domain (e.g., "Glass Transition Thermal Shock", "Viscosity-Speed Mismatch").
2. Provide precise, calibrated adjustments.
3. Calculate a confidence score based on the clarity of the symptoms and known material constants.
4. Assign importance weights (0 to 1) to the input parameters that most heavily influenced this diagnosis.
5. Decompose the risk into Thermal, Mechanical, and Structural factors (0-100).
6. Provide a list of physical "fixtures" or mechanical actions the operator should take (e.g., "Tighten X-belt", "Clean PEI plate with IPA", "Check V-roller tension").
7. Provide a detailed, technical explanation of the polymer behavior causing this issue.`,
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
