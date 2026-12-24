"use client";

import { useState } from "react";
import { CatReactionSticker } from "@/components/CatReactionSticker";
import { VERDICT_CONFIGS } from "@/lib/verdicts";
import type { AddressPreference, VerdictData, VerdictLevel } from "@/types/verdict";

interface VerdictResultProps {
  result: VerdictData;
  addressPreference?: AddressPreference;
  onTryAgain: () => void;
}

const ADDRESS_LABELS: Record<AddressPreference, string> = {
  girl: "Girl",
  boy: "Boy",
  neutral: "Neutral",
};

function VerdictGlyph({ verdict }: { verdict: VerdictLevel }) {
  switch (verdict) {
    case "COOKED":
      return (
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M14 3 C16 8, 22 10, 21 17 C21 22, 18 25, 14 25 C10 25, 7 22, 7 17 C7 12, 11 9, 14 3 Z"
            fill="#E6533D"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </svg>
      );
    case "SLIGHTLY COOKED":
      return (
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M8 21 H20 M10 16 C9 12, 12 10, 11 6 M16 16 C15 12, 18 10, 17 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "NOT COOKED":
      return (
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="16"
            height="16"
            fill="#FFF5DF"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path d="M10 14 L13 17 L19 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "COOKING":
      return (
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="14" r="7" fill="#FFF5DF" stroke="currentColor" strokeWidth="2.2" />
          <line x1="18" y1="18" x2="25" y2="23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "ABSOLUTELY COOKING":
      return (
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M14 3 L16.8 10.2 L24.5 11 L18.5 16 L20.4 23.8 L14 19.5 L7.6 23.8 L9.5 16 L3.5 11 L11.2 10.2 Z"
            fill="#F6D34A"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function VerdictResult({
  result,
  addressPreference,
  onTryAgain,
}: VerdictResultProps) {
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const config = VERDICT_CONFIGS[result.verdict] ?? VERDICT_CONFIGS["NOT COOKED"];

  const formattedShareText = [
    `am i cooked? — VERDICT: ${config.label}`,
    result.headline,
    "",
    result.reaction,
    `Reality check: ${result.realityCheck}`,
    `Final punchline: ${result.finalLine}`,
  ].join("\n");

  const showTemporaryFeedback = (message: string) => {
    setFeedbackMessage(message);
    window.setTimeout(() => {
      setFeedbackMessage((current) => (current === message ? null : current));
    }, 2600);
  };

  const writeToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to legacy execCommand fallback
    }

    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(helper);
      return copied;
    } catch {
      return false;
    }
  };

  const handleCopy = async () => {
    const ok = await writeToClipboard(formattedShareText);
    showTemporaryFeedback(
      ok
        ? "Verdict copied!"
        : "Could not access clipboard. Select and copy manually."
    );
  };

  const handleShare = async () => {
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({
          title: `am i cooked? — ${config.label}`,
          text: formattedShareText,
        });
        showTemporaryFeedback("Shared!");
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
    }

    const ok = await writeToClipboard(formattedShareText);
    showTemporaryFeedback(
      ok
        ? "Share unsupported here — copied text instead!"
        : "Unable to share automatically. Try copying instead."
    );
  };

  return (
    <article
      aria-live="polite"
      aria-label={`Verdict: ${config.label}`}
      className={`max-w-4xl mx-auto ${config.cardBgClass} ${config.cardTextClass} ink-border hard-shadow-lg p-5 sm:p-8 relative overflow-hidden animate-verdict-enter`}
    >
      {/* Decorative halftone dot texture */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-32 h-32 halftone-dots opacity-15 pointer-events-none"
      />

      {/* Top Strip: Verdict Badge + Heat Readout + Stamp */}
      <div
        className={`relative flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-dashed ${config.dividerClass}`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-2 ${config.badgeBgClass} ${config.badgeTextClass} ink-border px-3.5 py-1.5 font-display text-sm sm:text-base uppercase`}
          >
            <VerdictGlyph verdict={config.key} />
            <span>{config.label}</span>
          </span>

          <span className="font-grotesk text-xs font-bold px-2.5 py-1 border-2 border-current/45">
            {config.heatTag}
          </span>

          {addressPreference && (
            <span className="font-grotesk text-[11px] font-bold opacity-80">
              • Mode: {ADDRESS_LABELS[addressPreference]}
            </span>
          )}
        </div>

        <span
          className={`border-[2.5px] px-3 py-1 font-display text-xs uppercase tracking-wider animate-stamp ${config.stampClass}`}
        >
          {config.stampText}
        </span>
      </div>

      {/* Verdict Body: Headline above, Reaction + Cat Meme row, Reality Check below */}
      <div className="relative py-4 sm:py-5 space-y-4">
        <span className="font-hand text-sm sm:text-base font-bold block opacity-90">
          {config.marginNote}
        </span>

        <h3 className="font-display text-2xl sm:text-4xl leading-[1.02] uppercase">
          {result.headline}
        </h3>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
          <p
            className={`flex-1 min-w-0 text-base sm:text-lg font-semibold leading-relaxed ${
              config.key === "COOKED"
                ? "bg-[#FFF5DF] text-[#211D19] ink-border p-3.5 sm:p-4"
                : ""
            }`}
          >
            {result.reaction}
          </p>

          <div className="flex justify-center md:justify-end shrink-0">
            <CatReactionSticker verdict={config.key} />
          </div>
        </div>

        {/* Reality Check Box */}
        <div
          className={`${config.boxBgClass} ${config.boxTextClass} ink-border p-4 space-y-1`}
        >
          <span className="block font-grotesk text-[11px] font-bold uppercase tracking-wider opacity-75">
            Reality Check
          </span>
          <p className="text-sm sm:text-base font-semibold leading-snug">
            {result.realityCheck}
          </p>
        </div>
      </div>

      {/* Final Punchline + Interactive Actions */}
      <div
        className={`relative ${config.punchlineBgClass} ${config.punchlineTextClass} ink-border p-4 flex flex-col md:flex-row md:items-center justify-between gap-4`}
      >
        <div className="space-y-0.5">
          <span className="block font-grotesk text-[11px] font-bold uppercase tracking-wider opacity-80">
            Final Punchline
          </span>
          <p className="font-display text-base sm:text-lg leading-snug">
            {result.finalLine}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-press bg-[#FFF5DF] text-[#211D19] ink-border hard-shadow-sm px-3.5 py-2 min-h-[40px] font-grotesk text-xs font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6]"
          >
            Copy my verdict
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="btn-press bg-[#F6D34A] text-[#211D19] ink-border hard-shadow-sm px-3.5 py-2 min-h-[40px] font-grotesk text-xs font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6]"
          >
            Share this ↗
          </button>

          <button
            type="button"
            onClick={onTryAgain}
            className="btn-press bg-[#E6533D] text-[#FFF5DF] ink-border hard-shadow-sm px-3.5 py-2 min-h-[40px] font-grotesk text-xs font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF5DF]"
          >
            Try again ↺
          </button>
        </div>
      </div>

      {feedbackMessage && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 font-grotesk text-xs font-bold inline-block bg-[#211D19] text-[#F6D34A] px-3 py-1 ink-border"
        >
          {feedbackMessage}
        </p>
      )}
    </article>
  );
}
