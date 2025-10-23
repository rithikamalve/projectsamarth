"use server";

import { answerQuestion } from "@/ai/flows/answer-question";
import type { AnswerQuestionInput, AnswerQuestionOutput } from "@/ai/flows/answer-question";

export async function runAnswerQuestion(
  input: AnswerQuestionInput
): Promise<{ data: AnswerQuestionOutput | null; error: string | null }> {
  try {
    const output = await answerQuestion(input);
    return { data: output, error: null };
  } catch (e) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    console.error("Error in runAnswerQuestion:", error);
    return { data: null, error };
  }
}
