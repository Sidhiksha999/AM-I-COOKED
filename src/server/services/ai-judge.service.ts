import { createGoogleGenerativeAI } from "@ai-sdk/google";
import {
  APICallError,
  NoObjectGeneratedError,
  Output,
  generateText,
  type LanguageModel,
} from "ai";
import { hasAICredentials, type ServerEnvConfig } from "@/server/config/env";
import {
  ConfigurationError,
  ProviderTimeoutError,
  ProviderUnavailableError,
} from "@/server/errors/api-error";
import {
  JUDGE_SYSTEM_PROMPT,
  buildJudgeUserPrompt,
} from "@/server/prompts/judge-prompt";
import {
  JudgeResponseSchema,
  type JudgeResponseData,
  type ValidatedJudgeRequest,
} from "@/server/validation/judge-schema";

export type JudgeModelCaller = (params: {
  model: string;
  system: string;
  prompt: string;
  timeoutMs: number;
  config: ServerEnvConfig;
}) => Promise<unknown>;

function resolveModel(config: ServerEnvConfig, modelId: string): LanguageModel {
  if (config.googleApiKey) {
    const normalizedId = modelId.startsWith("google/")
      ? modelId.slice("google/".length)
      : modelId;
    const google = createGoogleGenerativeAI({ apiKey: config.googleApiKey });
    return google(normalizedId);
  }

  return modelId;
}

async function defaultModelCaller({
  model,
  system,
  prompt,
  timeoutMs,
  config,
}: {
  model: string;
  system: string;
  prompt: string;
  timeoutMs: number;
  config: ServerEnvConfig;
}): Promise<unknown> {
  const result = await generateText({
    model: resolveModel(config, model),
    system,
    prompt,
    output: Output.object({
      schema: JudgeResponseSchema,
      name: "CookedVerdict",
      description:
        "Structured reality-check verdict with category, headline, reaction, realityCheck, and finalLine.",
    }),
    maxOutputTokens: 420,
    temperature: 0.85,
    maxRetries: 1,
    timeout: timeoutMs,
  });

  return result.output;
}

function isTimeoutError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { name?: string; message?: string; cause?: unknown };
  if (err.name === "TimeoutError" || err.name === "AbortError") {
    return true;
  }
  if (
    typeof err.message === "string" &&
    /\b(timed out|timeout|aborted)\b/i.test(err.message)
  ) {
    return true;
  }
  return err.cause ? isTimeoutError(err.cause) : false;
}

function isGatewayAuthError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { name?: string; message?: string; statusCode?: number };
  if (err.name === "GatewayAuthenticationError") return true;
  if (
    err.name === "GatewayError" &&
    typeof err.message === "string" &&
    /unauthenticated|authentication/i.test(err.message)
  ) {
    return true;
  }
  return err.statusCode === 401 || err.statusCode === 403;
}

function mapProviderError(error: unknown): never {
  if (
    error instanceof ConfigurationError ||
    error instanceof ProviderTimeoutError ||
    error instanceof ProviderUnavailableError
  ) {
    throw error;
  }

  if (isTimeoutError(error)) {
    throw new ProviderTimeoutError();
  }

  if (isGatewayAuthError(error)) {
    throw new ConfigurationError(
      "AI provider authentication failed. Check GOOGLE_GENERATIVE_AI_API_KEY or AI_GATEWAY_API_KEY in .env.local."
    );
  }

  if (APICallError.isInstance(error)) {
    if (error.statusCode === 429) {
      throw new ProviderUnavailableError(
        429,
        "PROVIDER_RATE_LIMITED",
        "AI provider rate limit reached. Please try again shortly."
      );
    }
    if (error.statusCode === 401 || error.statusCode === 403) {
      throw new ConfigurationError(
        "AI provider authentication failed. Verify server API credentials."
      );
    }
    throw new ProviderUnavailableError(
      502,
      "AI_PROVIDER_ERROR",
      "The AI provider could not process the request right now."
    );
  }

  if (NoObjectGeneratedError.isInstance(error)) {
    throw new ProviderUnavailableError(
      502,
      "INVALID_AI_RESPONSE",
      "The AI judge returned an unreadable verdict format. Please try again."
    );
  }

  throw new ProviderUnavailableError();
}

export async function generateJudgment(
  input: ValidatedJudgeRequest,
  config: ServerEnvConfig,
  caller: JudgeModelCaller = defaultModelCaller
): Promise<JudgeResponseData> {
  if (!hasAICredentials(config)) {
    throw new ConfigurationError();
  }

  const userPrompt = buildJudgeUserPrompt(
    input.confession,
    input.addressPreference
  );

  // Retry once only if the model returned malformed/invalid structured output
  const maxAttempts = 2;
  let lastValidationFailure: unknown = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const rawOutput = await caller({
        model: config.aiModel,
        system: JUDGE_SYSTEM_PROMPT,
        prompt: userPrompt,
        timeoutMs: config.aiTimeoutMs,
        config,
      });

      const parsed = JudgeResponseSchema.safeParse(rawOutput);
      if (parsed.success) {
        return parsed.data;
      }

      lastValidationFailure = parsed.error;
    } catch (error) {
      if (NoObjectGeneratedError.isInstance(error) && attempt < maxAttempts) {
        lastValidationFailure = error;
        continue;
      }
      mapProviderError(error);
    }
  }

  if (lastValidationFailure) {
    throw new ProviderUnavailableError(
      502,
      "INVALID_AI_RESPONSE",
      "The AI judge returned an invalid verdict payload after retry."
    );
  }

  throw new ProviderUnavailableError();
}
