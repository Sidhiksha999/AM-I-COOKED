import { getServerConfig, type ServerEnvConfig } from "@/server/config/env";
import {
  ApiError,
  PayloadTooLargeError,
  ValidationError,
  toSafeErrorPayload,
} from "@/server/errors/api-error";
import {
  enforceRateLimit,
  extractClientIdentifier,
} from "@/server/middleware/rate-limit";
import {
  generateJudgment,
  type JudgeModelCaller,
} from "@/server/services/ai-judge.service";
import { JudgeRequestSchema } from "@/server/validation/judge-schema";

export interface ControllerResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

function resolveCorsHeaders(
  request: Request,
  config: ServerEnvConfig
): { headers: Record<string, string>; allowed: boolean } {
  const origin = request.headers.get("origin");
  const baseHeaders: Record<string, string> = {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    Vary: "Origin",
  };

  if (!origin) {
    return { headers: baseHeaders, allowed: true };
  }

  const host = request.headers.get("host");
  const sameOriginHttp = host ? `http://${host}` : null;
  const sameOriginHttps = host ? `https://${host}` : null;

  const isAllowed =
    origin === sameOriginHttp ||
    origin === sameOriginHttps ||
    config.allowedOrigins.includes(origin);

  if (!isAllowed) {
    return { headers: baseHeaders, allowed: false };
  }

  return {
    allowed: true,
    headers: {
      ...baseHeaders,
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "600",
    },
  };
}

export function handleJudgeOptions(
  request: Request,
  config: ServerEnvConfig = getServerConfig()
): ControllerResponse {
  const cors = resolveCorsHeaders(request, config);
  if (!cors.allowed) {
    return {
      statusCode: 403,
      headers: cors.headers,
      body: {
        success: false,
        error: {
          code: "CORS_FORBIDDEN",
          message: "Origin is not permitted to access this endpoint.",
        },
      },
    };
  }
  return {
    statusCode: 204,
    headers: cors.headers,
    body: null,
  };
}

export async function handleJudgePost(
  request: Request,
  options?: {
    config?: ServerEnvConfig;
    modelCaller?: JudgeModelCaller;
  }
): Promise<ControllerResponse> {
  const config = options?.config ?? getServerConfig();
  const cors = resolveCorsHeaders(request, config);

  if (!cors.allowed) {
    return {
      statusCode: 403,
      headers: cors.headers,
      body: {
        success: false,
        error: {
          code: "CORS_FORBIDDEN",
          message: "Origin is not permitted to access this endpoint.",
        },
      },
    };
  }

  try {
    // 1. Rate limiting
    const clientId = extractClientIdentifier(request.headers);
    const rate = enforceRateLimit(
      clientId,
      config.rateLimitMax,
      config.rateLimitWindowMs
    );

    const rateHeaders: Record<string, string> = {
      ...cors.headers,
      "X-RateLimit-Limit": String(rate.limit),
      "X-RateLimit-Remaining": String(rate.remaining),
    };

    // 2. Content-Type enforcement (blocks non-JSON CSRF simple requests)
    const contentType = request.headers.get("content-type")?.toLowerCase() || "";
    if (!contentType.includes("application/json")) {
      throw new ApiError(
        415,
        "UNSUPPORTED_MEDIA_TYPE",
        "Content-Type must be application/json."
      );
    }

    // 3. Content-Length & raw payload size guard
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredBytes = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(declaredBytes) && declaredBytes > config.maxRequestBytes) {
        throw new PayloadTooLargeError();
      }
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > config.maxRequestBytes) {
      throw new PayloadTooLargeError();
    }

    if (!rawBody.trim()) {
      throw new ValidationError("Request body cannot be empty.");
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawBody);
    } catch {
      throw new ValidationError("Request body must be valid JSON.", "INVALID_JSON");
    }

    // 3. Strict schema validation (rejects empty, oversized, invalid addressPreference, or extra keys)
    const validation = JudgeRequestSchema.safeParse(parsedJson);
    if (!validation.success) {
      const firstIssue = validation.error.issues[0];
      throw new ValidationError(
        firstIssue?.message || "Invalid request payload."
      );
    }

    // 4. AI verdict generation (never logs personal confession text)
    const verdictData = await generateJudgment(
      validation.data,
      config,
      options?.modelCaller
    );

    return {
      statusCode: 200,
      headers: rateHeaders,
      body: {
        success: true,
        data: verdictData,
      },
    };
  } catch (error) {
    // Log only non-sensitive operational metadata (never confession text or secrets)
    if (!(error instanceof ApiError) || error.statusCode >= 500) {
      const code = error instanceof ApiError ? error.code : "INTERNAL_ERROR";
      console.error(`[api/judge] request failed with code=${code}`);
    }

    const safe = toSafeErrorPayload(error);
    return {
      statusCode: safe.statusCode,
      headers: {
        ...cors.headers,
        ...safe.headers,
      },
      body: safe.body,
    };
  }
}
