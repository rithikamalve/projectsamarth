// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview Analyzes the production trend of a specific crop in a geographic region over the last decade and correlates it with climate data.
 *
 * - analyzeProductionTrend - A function that handles the analysis of production trends and correlation with climate data.
 * - AnalyzeProductionTrendInput - The input type for the analyzeProductionTrend function.
 * - AnalyzeProductionTrendOutput - The return type for the analyzeProductionTrend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeProductionTrendInputSchema = z.object({
  cropType: z.string().describe('The type of crop to analyze.'),
  geographicRegion: z.string().describe('The geographic region to analyze.'),
  years: z.number().describe('The number of years to analyze, defaults to 10 if not provided.'),
});
export type AnalyzeProductionTrendInput = z.infer<typeof AnalyzeProductionTrendInputSchema>;

const AnalyzeProductionTrendOutputSchema = z.object({
  summary: z.string().describe('A summary of the production trend and its correlation with climate data.'),
  dataSources: z.array(z.string()).describe('A list of the data sources used in the analysis.'),
});
export type AnalyzeProductionTrendOutput = z.infer<typeof AnalyzeProductionTrendOutputSchema>;

export async function analyzeProductionTrend(input: AnalyzeProductionTrendInput): Promise<AnalyzeProductionTrendOutput> {
  return analyzeProductionTrendFlow(input);
}

const analyzeProductionTrendPrompt = ai.definePrompt({
  name: 'analyzeProductionTrendPrompt',
  input: {schema: AnalyzeProductionTrendInputSchema},
  output: {schema: AnalyzeProductionTrendOutputSchema},
  prompt: `Analyze the production trend of {{cropType}} in {{geographicRegion}} over the last {{years}} years.
Correlate this trend with the corresponding climate data for the same period and provide a summary of the apparent impact.
Cite all data sources used in the analysis.

Ensure that the outputted summary is concise and data-backed. Also include a list of data sources that you used.
`,
});

const analyzeProductionTrendFlow = ai.defineFlow(
  {
    name: 'analyzeProductionTrendFlow',
    inputSchema: AnalyzeProductionTrendInputSchema,
    outputSchema: AnalyzeProductionTrendOutputSchema,
  },
  async input => {
    const years = input.years || 10;
    const augmentedInput = { ...input, years };
    const {output} = await analyzeProductionTrendPrompt(augmentedInput);
    return output!;
  }
);
