"use server";

import { analyzeProductionTrend } from "@/ai/flows/analyze-production-trend";
import type { AnalyzeProductionTrendInput, AnalyzeProductionTrendOutput } from "@/ai/flows/analyze-production-trend";
import { generatePolicyArguments } from "@/ai/flows/policy-argument-tool";
import type { PolicyArgumentInput, PolicyArgumentOutput } from "@/ai/flows/policy-argument-tool";

export async function runProductionAnalysis(
  input: AnalyzeProductionTrendInput
): Promise<{ data: AnalyzeProductionTrendOutput | null; error: string | null }> {
  try {
    const output = await analyzeProductionTrend(input);
    return { data: output, error: null };
  } catch (e) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    console.error("Error in runProductionAnalysis:", error);
    return { data: null, error };
  }
}

export async function runPolicyArgumentGeneration(
  input: PolicyArgumentInput
): Promise<{ data: PolicyArgumentOutput | null; error: string | null }> {
  try {
    const output = await generatePolicyArguments(input);
    return { data: output, error: null };
  } catch (e) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    console.error("Error in runPolicyArgumentGeneration:", error);
    return { data: null, error };
  }
}
