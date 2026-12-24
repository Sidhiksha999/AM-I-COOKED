export type VerdictLevel =
  | "COOKED"
  | "SLIGHTLY COOKED"
  | "NOT COOKED"
  | "COOKING"
  | "ABSOLUTELY COOKING";

export type AddressPreference = "girl" | "boy" | "neutral";

export interface VerdictData {
  verdict: VerdictLevel;
  headline: string;
  reaction: string;
  realityCheck: string;
  finalLine: string;
}

export interface ConfessionRequest {
  confession: string;
  addressPreference: AddressPreference;
}

export type JudgeSubmissionOutcome =
  | { status: "success"; data: VerdictData }
  | { status: "backend_unavailable"; message: string; code?: string }
  | { status: "error"; message: string; code?: string };

export type JudgeSubmitHandler = (
  request: ConfessionRequest
) => Promise<JudgeSubmissionOutcome>;
