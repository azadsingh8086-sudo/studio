
"use server";

import { generateConciseExplanation } from "@/ai/flows/generate-concise-explanation";
import { generateCodeExample } from "@/ai/flows/generate-code-examples";

interface ActionInput {
  concept: string;
  language: string;
  library: string;
}

export async function getAiResponse(input: ActionInput) {
  try {
    const [explanationResult, codeExampleResult] = await Promise.all([
      generateConciseExplanation({ concept: input.concept }),
      generateCodeExample({
        concept: input.concept,
        language: input.language,
        library: input.library,
      }),
    ]);

    return {
      explanation: explanationResult.explanation,
      codeExample: codeExampleResult.codeExample,
      error: null,
    };
  } catch (e: any) {
    console.error(e);
    return {
      explanation: null,
      codeExample: null,
      error: e.message || "An unexpected error occurred. Please try again.",
    };
  }
}
