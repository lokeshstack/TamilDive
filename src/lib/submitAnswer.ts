import { SubmitAnswerResponse } from "@/lib/gameData";

export interface SubmitAnswerOptions {
  /** Set true when the player clicks a "Did you mean...?" suggestion chip */
  acceptedSuggestion?: boolean;
}

const CLIENT_TIMEOUT_MS = 20000;

/**
 * Submits a player's answer to the secure Next.js API route (`/api/tamildive/submit`).
 * The Gemini API key stays exclusively on the server and is never exposed to the browser.
 */
export async function submitAnswer(
  promptId: string,
  text: string,
  options: SubmitAnswerOptions = {}
): Promise<SubmitAnswerResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

  try {
    const res = await fetch("/api/tamildive/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        promptId,
        answer: text,
        acceptedSuggestion: Boolean(options.acceptedSuggestion)
      }),
      signal: controller.signal
    });

    const data = (await res.json().catch(() => null)) as
      | (SubmitAnswerResponse & { error?: string })
      | null;

    if (!res.ok) {
      throw new Error(data?.error || `Submission failed (${res.status})`);
    }

    if (!data || !data.status || !data.tierId) {
      throw new Error("Invalid response from server");
    }

    return data;
  } finally {
    clearTimeout(timeout);
  }
}
