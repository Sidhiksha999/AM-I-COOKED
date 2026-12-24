"use client";

interface BackendNoticeProps {
  kind: "backend_unavailable" | "error";
  message: string;
  onRetry: () => void;
  onReset: () => void;
}

export function BackendNotice({
  kind,
  message,
  onRetry,
  onReset,
}: BackendNoticeProps) {
  const isBackendMissing = kind === "backend_unavailable";

  return (
    <section
      role="status"
      aria-live="polite"
      className={`max-w-3xl mx-auto ink-border hard-shadow-lg p-6 sm:p-7 relative animate-verdict-enter ${
        isBackendMissing
          ? "bg-[#B9A7E8] text-[#211D19]"
          : "bg-[#E6533D] text-[#FFF5DF]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-dashed border-current/35">
        <span className="inline-block bg-[#211D19] text-[#F6D34A] font-display text-xs px-3 py-1 uppercase">
          {isBackendMissing ? "KITCHEN TEMPORARILY CLOSED" : "DELIBERATION PAUSED"}
        </span>
        <span className="font-hand text-sm font-bold">
          {isBackendMissing
            ? "↳ waiting on AI provider config"
            : "↳ even the council tripped"}
        </span>
      </div>

      <div className="py-4 space-y-2">
        <h3 className="font-display text-xl sm:text-2xl uppercase leading-tight">
          {isBackendMissing
            ? "THE JUDGE HAS LEFT THE BUILDING."
            : "YOUR VERDICT IS STILL PENDING."}
        </h3>
        <p
          className={`text-sm sm:text-base font-semibold leading-relaxed ${
            !isBackendMissing
              ? "bg-[#FFF5DF] text-[#211D19] ink-border p-3"
              : ""
          }`}
        >
          {message}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onRetry}
          className="btn-press bg-[#F6D34A] text-[#211D19] ink-border hard-shadow-sm px-4 py-2.5 min-h-[44px] font-grotesk text-xs sm:text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6]"
        >
          Retry →
        </button>

        <button
          type="button"
          onClick={onReset}
          className="btn-press bg-[#FFF5DF] text-[#211D19] ink-border hard-shadow-sm px-4 py-2.5 min-h-[44px] font-grotesk text-xs sm:text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6]"
        >
          Edit confession ↺
        </button>
      </div>
    </section>
  );
}
