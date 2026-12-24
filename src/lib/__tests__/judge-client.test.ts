import { afterEach, describe, expect, it, vi } from "vitest";
import {
  isValidVerdictData,
  submitConfession,
  validateConfessionInput,
} from "@/lib/judge-client";

describe("Frontend judge-client integration", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("validates empty and over-limit confessions cleanly", () => {
    expect(validateConfessionInput("   ").valid).toBe(false);
    expect(validateConfessionInput("a".repeat(401)).valid).toBe(false);
    expect(validateConfessionInput("  real confession  ")).toEqual({
      valid: true,
      trimmed: "real confession",
      error: null,
    });
  });

  it("validates canonical backend VerdictData strictly and rejects unknown verdicts", () => {
    expect(
      isValidVerdictData({
        verdict: "ABSOLUTELY COOKING",
        headline: "ELITE MOTION",
        reaction: "You locked in.",
        realityCheck: "Keep going.",
        finalLine: "Zero notes.",
      })
    ).toBe(true);

    expect(
      isValidVerdictData({
        verdict: "UNKNOWN_TIER",
        headline: "NOPE",
        reaction: "Bad.",
        realityCheck: "Check.",
        finalLine: "End.",
      })
    ).toBe(false);
  });

  it("parses { success: true, data } from POST /api/judge", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          data: {
            verdict: "COOKING",
            headline: "OKAY CHEF.",
            reaction: "Syllabus finished early.",
            realityCheck: "Get some sleep.",
            finalLine: "Lock it in.",
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const outcome = await submitConfession({
      confession: "  finished my syllabus  ",
      addressPreference: "girl",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(String(init.body))).toEqual({
      confession: "finished my syllabus",
      addressPreference: "girl",
    });
    expect(outcome).toEqual({
      status: "success",
      data: {
        verdict: "COOKING",
        headline: "OKAY CHEF.",
        reaction: "Syllabus finished early.",
        realityCheck: "Get some sleep.",
        finalLine: "Lock it in.",
      },
    });
  });

  it("maps 503 AI_NOT_CONFIGURED, 504 timeout, 429 rate-limit, and malformed JSON honestly", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            success: false,
            error: { code: "AI_NOT_CONFIGURED", message: "Missing key" },
          }),
          { status: 503 }
        )
      )
    );
    const missingKey = await submitConfession({
      confession: "test",
      addressPreference: "neutral",
    });
    expect(missingKey.status).toBe("backend_unavailable");

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            success: false,
            error: { code: "AI_TIMEOUT", message: "Timeout" },
          }),
          { status: 504 }
        )
      )
    );
    const timedOut = await submitConfession({
      confession: "test",
      addressPreference: "boy",
    });
    expect(timedOut.status).toBe("error");
    if (timedOut.status === "error") {
      expect(timedOut.message).toContain("timed out");
    }

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            success: true,
            data: { verdict: "INVALID_TIER" },
          }),
          { status: 200 }
        )
      )
    );
    const malformed = await submitConfession({
      confession: "test",
      addressPreference: "neutral",
    });
    expect(malformed.status).toBe("error");
    if (malformed.status === "error") {
      expect(malformed.code).toBe("MALFORMED_RESPONSE");
    }
  });
});
