export interface ServerEnvConfig {
  googleApiKey: string | undefined;
  aiGatewayApiKey: string | undefined;
  vercelOidcToken: string | undefined;
  aiModel: string;
  aiTimeoutMs: number;
  allowedOrigins: string[];
  rateLimitMax: number;
  rateLimitWindowMs: number;
  maxRequestBytes: number;
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseOrigins(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
}

export function getServerConfig(
  env: NodeJS.ProcessEnv = process.env
): ServerEnvConfig {
  const googleApiKey =
    env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    env.GEMINI_API_KEY?.trim() ||
    undefined;

  const aiGatewayApiKey = env.AI_GATEWAY_API_KEY?.trim() || undefined;
  const vercelOidcToken = env.VERCEL_OIDC_TOKEN?.trim() || undefined;

  const defaultModel = googleApiKey
    ? "gemini-3.5-flash-lite"
    : "google/gemini-3.5-flash-lite";

  return {
    googleApiKey,
    aiGatewayApiKey,
    vercelOidcToken,
    aiModel: env.AI_MODEL?.trim() || defaultModel,
    aiTimeoutMs: parsePositiveInt(env.AI_TIMEOUT_MS, 15_000),
    allowedOrigins: parseOrigins(env.ALLOWED_ORIGINS),
    rateLimitMax: parsePositiveInt(env.RATE_LIMIT_MAX, 20),
    rateLimitWindowMs: parsePositiveInt(env.RATE_LIMIT_WINDOW_MS, 60_000),
    maxRequestBytes: 8_192,
  };
}

export function hasAICredentials(config: ServerEnvConfig): boolean {
  return Boolean(
    config.googleApiKey || config.aiGatewayApiKey || config.vercelOidcToken
  );
}
