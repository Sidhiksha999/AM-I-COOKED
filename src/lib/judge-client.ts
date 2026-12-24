import { MAX_CONFESSION_LENGTH, VERDICT_ORDER } from "@/lib/verdicts";
import type {
  ConfessionRequest,
  JudgeSubmissionOutcome,
  JudgeSubmitHandler,
  VerdictData,
  VerdictLevel,
} from "@/types/verdict";

const DEFAULT_JUDGE_ENDPOINT =
  process.env.NEXT_PUBLIC_JUDGE_API_URL || "/api/judge";

const CLIENT_REQUEST_TIMEOUT_MS = 18_000;

function isValidVerdictLevel(value: unknown): value is VerdictLevel {
  return (
    typeof value === "string" &&
    (VERDICT_ORDER as readonly string[]).includes(value)
  );
}

export function isValidVerdictData(payload: unknown): payload is VerdictData {
  if (!payload || typeof payload !== "object") return false;
  const candidate = payload as Record<string, unknown>;
  return (
    isValidVerdictLevel(candidate.verdict) &&
    typeof candidate.headline === "string" &&
    candidate.headline.trim().length > 0 &&
    typeof candidate.reaction === "string" &&
    candidate.reaction.trim().length > 0 &&
    typeof candidate.realityCheck === "string" &&
    candidate.realityCheck.trim().length > 0 &&
    typeof candidate.finalLine === "string" &&
    candidate.finalLine.trim().length > 0
  );
}

export function validateConfessionInput(raw: string): {
  valid: boolean;
  trimmed: string;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      trimmed,
      error: "Drop an actual confession first — empty vibes cannot be judged.",
    };
  }
  if (raw.length > MAX_CONFESSION_LENGTH) {
    return {
      valid: false,
      trimmed,
      error: `Keep it under ${MAX_CONFESSION_LENGTH} characters (currently ${raw.length}).`,
    };
  }
  return { valid: true, trimmed, error: null };
}

function mapApiErrorMessage(
  status: number,
  code?: string,
  fallbackMessage?: string
): { outcomeStatus: "backend_unavailable" | "error"; message: string } {
  if (code === "AI_NOT_CONFIGURED" || status === 503) {
    return {
      outcomeStatus: "backend_unavailable",
      message:
        fallbackMessage ||
        "The AI provider key isn't configured or accepted on the server yet.",
    };
  }

  if (code === "AI_TIMEOUT" || status === 504) {
    return {
      outcomeStatus: "error",
      message:
        "Even the AI needs a minute — the council timed out while deliberating. Try again.",
    };
  }

  if (
    code === "RATE_LIMITED" ||
    code === "PROVIDER_RATE_LIMITED" ||
    status === 429
  ) {
    return {
      outcomeStatus: "error",
      message:
        "Slow down bestie — even the AI needs a breather. Give it a few seconds and try again.",
    };
  }

  if (
    code === "INVALID_AI_RESPONSE" ||
    code === "AI_PROVIDER_ERROR" ||
    status >= 500
  ) {
    return {
      outcomeStatus: "error",
      message:
        "Server's having a breakdown. Very relatable. Hit retry in a second.",
    };
  }

  return {
    outcomeStatus: "error",
    message:
      fallbackMessage ||
      `The council rejected that request (status ${status}). Try tweaking your confession.`,
  };
}

export async function submitConfession(
  request: ConfessionRequest,
  customHandler?: JudgeSubmitHandler
): Promise<JudgeSubmissionOutcome> {
  const check = validateConfessionInput(request.confession);
  if (!check.valid) {
    return {
      status: "error",
      message: check.error || "Please enter a valid confession.",
    };
  }

  const normalizedRequest: ConfessionRequest = {
    confession: check.trimmed,
    addressPreference: request.addressPreference,
  };

  if (customHandler) {
    return customHandler(normalizedRequest);
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => {
    controller.abort();
  }, CLIENT_REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(DEFAULT_JUDGE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(normalizedRequest),
      signal: controller.signal,
    });

    if (
      response.status === 404 ||
      response.status === 405 ||
      response.status === 501
    ) {
      return {
        status: "backend_unavailable",
        code: "ENDPOINT_NOT_FOUND",
        message:
          "THE JUDGE HAS LEFT THE BUILDING. Could not find the verdict endpoint.",
      };
    }

    let parsedBody: unknown = null;
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }

    if (!response.ok) {
      const errEnvelope = parsedBody as {
        success?: boolean;
        error?: { code?: string; message?: string };
      } | null;
      const code = errEnvelope?.error?.code;
      const serverMsg = errEnvelope?.error?.message;
      const mapped = mapApiErrorMessage(response.status, code, serverMsg);
      return {
        status: mapped.outcomeStatus,
        code,
        message: mapped.message,
      };
    }

    // Backend returns { success: true, data: { verdict, headline, reaction, realityCheck, finalLine } }
    const envelope = parsedBody as {
      success?: boolean;
      data?: unknown;
    } | null;

    if (
      !envelope ||
      envelope.success !== true ||
      !isValidVerdictData(envelope.data)
    ) {
      return {
        status: "error",
        code: "MALFORMED_RESPONSE",
        message:
          "Server's having a breakdown — it sent back a garbled verdict. Try again.",
      };
    }

    return { status: "success", data: envelope.data };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        status: "error",
        code: "CLIENT_TIMEOUT",
        message:
          "Even the AI needs a minute. Your verdict took too long — hit retry.",
      };
    }
    return {
      status: "backend_unavailable",
      code: "NETWORK_ERROR",
      message:
        "THE JUDGE HAS LEFT THE BUILDING. Network error reaching the verdict server.",
    };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}
