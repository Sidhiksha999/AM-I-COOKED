"use client";

import { useEffect, useState } from "react";
import { LOADING_MESSAGES } from "@/lib/verdicts";

export function LoadingExperience() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Evaluating your confession"
      className="max-w-3xl mx-auto bg-[#3448D6] text-[#FFF5DF] ink-border hard-shadow-lg p-6 sm:p-8 relative"
    >
      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Original CSS/SVG Toaster Dial */}
        <div
          aria-hidden="true"
          className="w-16 h-16 bg-[#F6D34A] text-[#211D19] ink-border hard-shadow-sm flex items-center justify-center shrink-0 -rotate-3"
        >
          <svg
            viewBox="0 0 48 48"
            className="w-10 h-10 animate-spin"
            style={{ animationDuration: "3.2s" }}
            fill="none"
          >
            <circle
              cx="24"
              cy="24"
              r="18"
              stroke="#211D19"
              strokeWidth="3"
              strokeDasharray="6 5"
            />
            <circle cx="24" cy="24" r="5" fill="#E6533D" stroke="#211D19" strokeWidth="2.5" />
            <line
              x1="24"
              y1="24"
              x2="24"
              y2="10"
              stroke="#211D19"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3 text-center sm:text-left">
          <div className="inline-block bg-[#211D19] text-[#F6D34A] font-grotesk text-[11px] font-bold px-2.5 py-0.5 uppercase tracking-wider">
            Deliberating
          </div>

          <p className="font-display text-xl sm:text-2xl leading-tight min-h-[2.6rem] flex items-center justify-center sm:justify-start">
            {LOADING_MESSAGES[messageIndex]}
          </p>

          {/* Animated Meter */}
          <div className="w-full h-4 bg-[#FFF5DF] ink-border overflow-hidden">
            <div className="h-full w-2/3 bg-[#E6533D] border-r-[2.5px] border-[#211D19] animate-loading-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
