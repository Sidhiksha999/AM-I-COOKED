export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly headers: Record<string, string>;

  constructor(
    statusCode: number,
    code: string,
    message: string,
    headers: Record<string, string> = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.headers = headers;
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, code = "VALIDATION_ERROR") {
    super(400, code, message);
    this.name = "ValidationError";
  }
}

export class PayloadTooLargeError extends ApiError {
  constructor(message = "Request payload exceeds the allowed size limit.") {
    super(413, "PAYLOAD_TOO_LARGE", message);
    this.name = "PayloadTooLargeError";
  }
}

export class RateLimitError extends ApiError {
  constructor(retryAfterSeconds: number) {
    super(
      429,
      "RATE_LIMITED",
      "Slow down — the council needs a breather. Try again in a moment.",
      { "Retry-After": String(Math.max(1, retryAfterSeconds)) }
    );
    this.name = "RateLimitError";
  }
}

export class ConfigurationError extends ApiError {
  constructor(
    message = "AI service is not configured on the server. Set GOOGLE_GENERATIVE_AI_API_KEY or AI_GATEWAY_API_KEY."
  ) {
    super(503, "AI_NOT_CONFIGURED", message);
    this.name = "ConfigurationError";
  }
}

export class ProviderTimeoutError extends ApiError {
  constructor(
    message = "The AI judge took too long to respond. Please try again."
  ) {
    super(504, "AI_TIMEOUT", message);
    this.name = "ProviderTimeoutError";
  }
}

export class ProviderUnavailableError extends ApiError {
  constructor(
    statusCode = 502,
    code = "AI_PROVIDER_ERROR",
    message = "The AI judge is temporarily unavailable. Please try again."
  ) {
    super(statusCode, code, message);
    this.name = "ProviderUnavailableError";
  }
}

export function toSafeErrorPayload(error: unknown): {
  statusCode: number;
  headers: Record<string, string>;
  body: {
    success: false;
    error: {
      code: string;
      message: string;
    };
  };
} {
  if (error instanceof ApiError) {
    return {
      statusCode: error.statusCode,
      headers: error.headers,
      body: {
        success: false,
        error: {
          code: error.code,
          message: error.message,
        },
      },
    };
  }

  return {
    statusCode: 500,
    headers: {},
    body: {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Something went wrong while judging your situation.",
      },
    },
  };
}
