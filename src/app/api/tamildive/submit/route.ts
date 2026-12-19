import { NextResponse } from "next/server";
import { z } from "zod";
import { PROMPT_BY_ID } from "@/lib/gameData";
import { judgeAnswer } from "@/lib/geminiJudge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUESTS_PER_MINUTE = 30;
const RATE_WINDOW_MS = 60_000;
const rateBuckets = new Map<string, number[]>();

const submitSchema = z.object({
  promptId: z.string().trim().min(1).max(64),
  answer: z.string().max(120).optional().default(""),
  acceptedSuggestion: z.boolean().optional().default(false)
});

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const timestamps = (rateBuckets.get(ip) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    rateBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);

  // Periodically prune stale IP keys so memory stays bounded
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((t) => t <= windowStart)) {
        rateBuckets.delete(k);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser clients / same-origin curl
  const host = req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * POST /api/tamildive/submit
 *
 * Server-only endpoint that validates, classifies, spell-checks, and scores
 * TamilDive answers using Google Gemini (with a safe fallback when no API key is set).
 * The API key lives exclusively in server environment variables and is never sent to clients.
 */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) }
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = submitSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request parameters." }, { status: 400 });
  }

  const prompt = PROMPT_BY_ID[parsed.data.promptId];
  if (!prompt) {
    return NextResponse.json({ error: "Unknown prompt ID." }, { status: 400 });
  }

  try {
    const result = await judgeAnswer(
      prompt,
      parsed.data.answer,
      parsed.data.acceptedSuggestion
    );

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store"
      }
    });
  } catch {
    // Never return raw errors or secret details to the client
    return NextResponse.json(
      { error: "Unable to evaluate answer right now. Please try again." },
      { status: 500 }
    );
  }
}
