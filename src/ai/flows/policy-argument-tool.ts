'use server';

/**
 * @fileOverview An AI tool to generate data-backed arguments for promoting specific agricultural policies.
 *
 * - generatePolicyArguments - A function that generates arguments for promoting drought-resistant crops over water-intensive crops.
 * - PolicyArgumentInput - The input type for the generatePolicyArguments function.
 * - PolicyArgumentOutput - The return type for the generatePolicyArguments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PolicyArgumentInputSchema = z.object({
  geographicRegion: z.string().describe('The geographic region to analyze.'),
  cropTypeA: z.string().describe('The drought-resistant crop type to promote.'),
  cropTypeB: z.string().describe('The water-intensive crop type to discourage.'),
  yearsOfHistoricalData: z
    .number()
    .describe('The number of years of historical data to consider.'),
});
export type PolicyArgumentInput = z.infer<typeof PolicyArgumentInputSchema>;

const PolicyArgumentOutputSchema = z.object({
  arguments: z
    .array(z.string())
    .describe(
      'A list of compelling data-backed arguments to support the policy.'
    ),
});
export type PolicyArgumentOutput = z.infer<typeof PolicyArgumentOutputSchema>;

export async function generatePolicyArguments(
  input: PolicyArgumentInput
): Promise<PolicyArgumentOutput> {
  return policyArgumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'policyArgumentPrompt',
  input: {schema: PolicyArgumentInputSchema},
  output: {schema: PolicyArgumentOutputSchema},
  prompt: `You are an expert policy advisor specializing in agricultural economics and climate resilience.

You will use historical climate and agricultural data to formulate compelling arguments for promoting the cultivation of {{cropTypeA}} (drought-resistant) over {{cropTypeB}} (water-intensive) in {{geographicRegion}}.

Consider data from the last {{yearsOfHistoricalData}} years.

Provide three distinct, data-backed arguments to support this policy. Each argument should be concise and clearly highlight the benefits of {{cropTypeA}} over {{cropTypeB}} in the context of the specified region and historical climate patterns.

Ensure your arguments are grounded in factual data and emphasize the economic, environmental, and social advantages of the proposed shift in crop cultivation.

Arguments:
`,
});

const policyArgumentFlow = ai.defineFlow(
  {
    name: 'policyArgumentFlow',
    inputSchema: PolicyArgumentInputSchema,
    outputSchema: PolicyArgumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
