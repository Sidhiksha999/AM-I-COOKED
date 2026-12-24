import { z } from "zod";

export const MAX_CONFESSION_LENGTH = 400;

export const VERDICT_CATEGORIES = [
  "COOKED",
  "SLIGHTLY COOKED",
  "NOT COOKED",
  "COOKING",
  "ABSOLUTELY COOKING",
] as const;

export type VerdictCategory = (typeof VERDICT_CATEGORIES)[number];

export const ADDRESS_PREFERENCES = ["girl", "boy", "neutral"] as const;
export type BackendAddressPreference = (typeof ADDRESS_PREFERENCES)[number];

export const JudgeRequestSchema = z
  .object({
    confession: z
      .string({
        error: "confession is required and must be a string.",
      })
      .transform((val) => val.trim())
      .refine((val) => val.length > 0, {
        message: "confession cannot be empty.",
      })
      .refine((val) => val.length <= MAX_CONFESSION_LENGTH, {
        message: `confession must be at most ${MAX_CONFESSION_LENGTH} characters.`,
      }),
    addressPreference: z.enum(ADDRESS_PREFERENCES, {
      error: "addressPreference must be one of: girl, boy, neutral.",
    }),
  })
  .strict();

export type ValidatedJudgeRequest = z.infer<typeof JudgeRequestSchema>;

const nonEmptyTrimmedString = (fieldName: string, maxLen: number) =>
  z
    .string({
      error: `${fieldName} is required and must be a string.`,
    })
    .transform((val) => val.trim())
    .refine((val) => val.length > 0, {
      message: `${fieldName} cannot be empty.`,
    })
    .refine((val) => val.length <= maxLen, {
      message: `${fieldName} exceeds maximum length of ${maxLen}.`,
    });

export const JudgeResponseSchema = z
  .object({
    verdict: z.enum(VERDICT_CATEGORIES, {
      error: "verdict must be one of the 5 approved categories.",
    }),
    headline: nonEmptyTrimmedString("headline", 140),
    reaction: nonEmptyTrimmedString("reaction", 420),
    realityCheck: nonEmptyTrimmedString("realityCheck", 420),
    finalLine: nonEmptyTrimmedString("finalLine", 200),
  })
  .strict();

export type JudgeResponseData = z.infer<typeof JudgeResponseSchema>;
