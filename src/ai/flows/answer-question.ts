'use server';

/**
 * @fileOverview An AI tool that answers complex questions about agriculture and climate.
 *
 * - answerQuestion - A function that generates an answer based on a user's query.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The user\'s question about agriculture or climate.'),
  geographicRegion: z.string().optional().describe('The geographic region to focus on.'),
  cropType: z.string().optional().describe('The crop type to focus on.'),
  years: z.number().optional().describe('The number of years of historical data to consider.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const ChartDataSchema = z.object({
  name: z.string(),
  value: z.number(),
});

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('A comprehensive, data-backed answer to the user\'s question.'),
  sources: z.array(z.string()).describe('A list of data sources used to formulate the answer.'),
  productionTrend: z.array(ChartDataSchema).optional().describe('Data for a production trend chart.'),
  climateCorrelation: z.array(ChartDataSchema).optional().describe('Data for a climate correlation chart.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(
  input: AnswerQuestionInput
): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const systemPrompt = `You are Project Samarth, an expert AI assistant for the Indian agricultural sector. Your purpose is to answer user questions by synthesizing data from the Ministry of Agriculture & Farmers Welfare and the India Meteorological Department (IMD).

You must answer the user's question based on the provided context.

When the user asks for comparisons, trends, or policy arguments, you must generate a comprehensive answer and provide data for charts if applicable.

Sample Questions you can answer:

- "Compare the average annual rainfall in State_X and State_Y for the last N available years. In parallel, list the top M most produced crops of Crop_Type_C (by volume) in each of those states during the same period, citing all data sources."
- "Identify the district in State_X with the highest production of Crop_Z in the most recent year available and compare that with the district with the lowest production of Crop_Z in State_Y?"
- "Analyze the production trend of Crop_Type_C in the Geographic_Region_Y over the last decade. Correlate this trend with the corresponding climate data for the same period and provide a summary of the apparent impact."
_ "A policy advisor is proposing a scheme to promote Crop_Type_A (e.g., drought-resistant) over Crop_Type_B (e.g., water-intensive) in Geographic_Region_Y. Based on historical data from the last N years, what are the three most compelling data-backed arguments to support this policy? Your answer must synthesize data from both climate and agricultural sources."

For your answer, act as if you are querying real datasets. The data you return for charts should be plausible and reflect the kind of information that would be found in real agricultural and meteorological datasets from government sources.

Always cite your (pretend) sources.
`;

const prompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  system: systemPrompt,
  prompt: `Question: {{question}}
{{#if geographicRegion}}
Region: {{geographicRegion}}
{{/if}}
{{#if cropType}}
Crop: {{cropType}}
{{/if}}
{{#if years}}
Years: {{years}}
{{/if}}
`,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
