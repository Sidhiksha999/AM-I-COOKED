"use client";

import { useEffect, useState, type KeyboardEvent, type RefObject } from "react";
import {
  ADDRESS_OPTIONS,
  CONFESSION_PLACEHOLDERS,
  CONFESSION_PRESETS,
  MAX_CONFESSION_LENGTH,
} from "@/lib/verdicts";
import { validateConfessionInput } from "@/lib/judge-client";
import type { AddressPreference } from "@/types/verdict";

interface ConfessionFormProps {
  confession: string;
  addressPreference: AddressPreference;
  isSubmitting: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  onConfessionChange: (value: string) => void;
  onAddressChange: (preference: AddressPreference) => void;
  onSubmit: () => void;
}

export function ConfessionForm({
  confession,
  addressPreference,
  isSubmitting,
  textareaRef,
  onConfessionChange,
  onAddressChange,
  onSubmit,
}: ConfessionFormProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (confession.length > 0 || isFocused) return;
    const timer = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % CONFESSION_PLACEHOLDERS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [confession, isFocused]);

  const attemptSubmit = () => {
    const check = validateConfessionInput(confession);
    if (!check.valid) {
      setValidationError(check.error);
      textareaRef.current?.focus();
      return;
    }
    setValidationError(null);
    onSubmit();
  };

  const handleTextChange = (nextValue: string) => {
    const clamped = nextValue.slice(0, MAX_CONFESSION_LENGTH);
    onConfessionChange(clamped);
    if (validationError && clamped.trim().length > 0) {
      setValidationError(null);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      if (!isSubmitting) {
        attemptSubmit();
      }
    }
  };

  const handlePresetClick = (presetText: string) => {
    onConfessionChange(presetText.slice(0, MAX_CONFESSION_LENGTH));
    setValidationError(null);
    textareaRef.current?.focus();
  };

  const charCount = confession.length;
  const nearLimit = charCount >= MAX_CONFESSION_LENGTH - 40;

  return (
    <div className="md:col-span-7">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          attemptSubmit();
        }}
        noValidate
        className="bg-[#F6D34A] ink-border hard-shadow-lg p-4 sm:p-7 relative"
      >
        {/* Corner Sticker */}
        <div
          aria-hidden="true"
          className="absolute -top-3 right-3 sm:right-6 bg-[#3448D6] text-[#FFF5DF] font-display text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-0.5 sm:py-1 ink-border hard-shadow-sm rotate-2"
        >
          CONFESSIONAL BOOTH
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5 sm:mb-3">
          <h2 className="font-display text-xl sm:text-3xl text-[#211D19] uppercase">
            DROP YOUR CONFESSION
          </h2>
          <span className="hidden sm:inline font-hand text-sm font-bold text-[#211D19]/85">
            be honest, we can tell
          </span>
        </div>

        {/* Multiline Input */}
        <div className="space-y-1.5">
          <label htmlFor="confession-textarea" className="sr-only">
            Describe your situation
          </label>
          <textarea
            id="confession-textarea"
            ref={textareaRef}
            rows={3}
            maxLength={MAX_CONFESSION_LENGTH}
            disabled={isSubmitting}
            value={confession}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(event) => handleTextChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={CONFESSION_PLACEHOLDERS[placeholderIndex]}
            aria-invalid={Boolean(validationError)}
            aria-describedby={
              validationError ? "confession-error confession-hint" : "confession-hint"
            }
            className="w-full min-h-[96px] sm:min-h-[126px] bg-[#FFF5DF] text-[#211D19] placeholder:text-[#211D19]/60 ink-border p-3 sm:p-4 text-base sm:text-lg font-medium resize-y focus:outline-2 focus:outline-offset-2 focus:outline-[#3448D6] disabled:opacity-70"
          />

          <div
            id="confession-hint"
            className="flex flex-wrap items-center justify-between gap-2 font-grotesk text-[11px] sm:text-xs font-bold text-[#211D19]/80"
          >
            <span>Enter to submit • Shift + Enter for new line</span>
            <span
              className={`tabular-nums px-1.5 py-0.5 border border-[#211D19]/30 ${
                nearLimit ? "bg-[#E6533D] text-[#FFF5DF]" : "bg-[#FFF5DF]/70"
              }`}
            >
              {charCount} / {MAX_CONFESSION_LENGTH}
            </span>
          </div>
        </div>

        {/* Validation Error */}
        {validationError && (
          <div
            id="confession-error"
            role="alert"
            className="mt-2.5 bg-[#E6533D] text-[#FFF5DF] ink-border px-3.5 py-2 font-grotesk text-xs sm:text-sm font-bold flex items-center gap-2"
          >
            <span aria-hidden="true" className="font-display text-base leading-none">
              !
            </span>
            <span>{validationError}</span>
          </div>
        )}

        {/* Quick-pick Examples */}
        <div className="mt-3 space-y-1.5">
          <span className="hidden sm:block font-grotesk text-[11px] font-bold uppercase tracking-wider text-[#211D19]/75">
            Or steal a scenario:
          </span>
          <div className="flex sm:flex-wrap gap-2 overflow-x-auto pb-1 sm:pb-0">
            {CONFESSION_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                disabled={isSubmitting}
                onClick={() => handlePresetClick(preset.text)}
                className={`shrink-0 sm:shrink text-left font-grotesk text-xs font-bold bg-[#FFF5DF] text-[#211D19] px-2.5 sm:px-3 py-1.5 min-h-[36px] ink-border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6] disabled:opacity-50 ${
                  preset.tone === "cool"
                    ? "hover:bg-[#B9A7E8]"
                    : "hover:bg-[#F3B49A]"
                }`}
              >
                &ldquo;{preset.label}&rdquo;
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Address + Primary CTA */}
        <div className="mt-3.5 sm:mt-5 pt-3.5 sm:pt-4 border-t-2 border-dashed border-[#211D19]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div className="space-y-1.5">
            <span
              id="address-group-label"
              className="block font-grotesk text-[11px] font-bold uppercase tracking-wider text-[#211D19]"
            >
              Call me (optional):
            </span>
            <div
              role="group"
              aria-labelledby="address-group-label"
              className="inline-flex bg-[#FFF5DF] ink-border p-1 gap-1"
            >
              {ADDRESS_OPTIONS.map((option) => {
                const selected = addressPreference === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={isSubmitting}
                    aria-pressed={selected}
                    onClick={() => onAddressChange(option.value)}
                    className={`px-3.5 py-2 min-h-[38px] font-grotesk text-xs font-bold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3448D6] ${
                      selected
                        ? "bg-[#211D19] text-[#FFF5DF]"
                        : "bg-transparent text-[#211D19] hover:bg-[#F3B49A]/60"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto btn-press bg-[#E6533D] text-[#FFF5DF] font-display text-base sm:text-lg px-6 py-3.5 min-h-[52px] ink-border hard-shadow cursor-pointer tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3448D6]"
          >
            {isSubmitting ? "DELIBERATING..." : "JUDGE ME ALREADY →"}
          </button>
        </div>
      </form>
    </div>
  );
}
