"use client";

import { useState } from "react";
import { LoadingExperience } from "@/components/LoadingExperience";
import { Navbar } from "@/components/Navbar";
import { VerdictResult } from "@/components/VerdictResult";
import type { VerdictData } from "@/types/verdict";

const DEV_FIXTURES: readonly VerdictData[] = [
  {
    verdict: "COOKED",
    headline: "GIRL, YOU ARE EXTRA CRISPY.",
    reaction:
      "Three days of silence isn't being busy at work — it's a soft-launch ghosting.",
    realityCheck:
      "Someone who wants to reply finds 12 seconds between scrolling reels.",
    finalLine: "Mute the thread, drink water, and put the phone face down.",
  },
  {
    verdict: "SLIGHTLY COOKED",
    headline: "MEDIUM HEAT, NOT ASHES YET.",
    reaction:
      "Liking a 2019 photo is forensic-level evidence, yes. Unliking it makes it worse.",
    realityCheck:
      "People notice for ten minutes and then go right back to worrying about themselves.",
    finalLine: "Act completely normal and never scroll past week three again.",
  },
  {
    verdict: "NOT COOKED",
    headline: "UNCLENCH. YOU ARE FINE.",
    reaction:
      "You studied the syllabus and you are panicking over one footnote? Be serious.",
    realityCheck:
      "Over-preparing with dramatic flair is not the same thing as failing.",
    finalLine: "Close the laptop, get eight hours of sleep, eat breakfast.",
  },
  {
    verdict: "COOKING",
    headline: "OKAY CHEF, WE SEE THE VISION.",
    reaction:
      "You started early, cut distractions, and actually followed through on the scary plan.",
    realityCheck:
      "Quiet consistency beats loud motivation every single day of the week.",
    finalLine: "Stay locked in for 48 more hours before celebrating.",
  },
  {
    verdict: "ABSOLUTELY COOKING",
    headline: "FIVE-STAR CHEF. ZERO NOTES.",
    reaction:
      "Dream internship secured?! You didn't just pass the bar — you bought the restaurant.",
    realityCheck:
      "This is the rare moment where imposter syndrome is legally evicted.",
    finalLine: "Send the victory screenshot to the group chat immediately.",
  },
];

export function DevVerdictsHarness() {
  const [resetLog, setResetLog] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
        <div className="bg-[#211D19] text-[#F6D34A] ink-border p-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-sm uppercase">
            DEV QA HARNESS — LOADING &amp; ALL 5 VERDICT TREATMENTS
          </span>
          {resetLog && (
            <span className="bg-[#FFF5DF] text-[#211D19] px-2.5 py-1 font-grotesk text-xs font-bold">
              {resetLog}
            </span>
          )}
        </div>

        <LoadingExperience />

        <div className="space-y-8">
          {DEV_FIXTURES.map((fixture) => (
            <VerdictResult
              key={fixture.verdict}
              result={fixture}
              addressPreference="neutral"
              onTryAgain={() =>
                setResetLog(`Try again triggered on ${fixture.verdict}`)
              }
            />
          ))}
        </div>
      </main>
    </div>
  );
}
