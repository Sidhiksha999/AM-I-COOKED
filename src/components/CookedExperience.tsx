"use client";

import { useRef, useState } from "react";
import { BackendNotice } from "@/components/BackendNotice";
import { ConfessionForm } from "@/components/ConfessionForm";
import { HeroSection } from "@/components/HeroSection";
import { LoadingExperience } from "@/components/LoadingExperience";
import { VerdictResult } from "@/components/VerdictResult";
import { submitConfession } from "@/lib/judge-client";
import type {
  AddressPreference,
  JudgeSubmitHandler,
  VerdictData,
} from "@/types/verdict";

interface CookedExperienceProps {
  submitHandler?: JudgeSubmitHandler;
}

type StageState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "result"; data: VerdictData; addressUsed: AddressPreference }
  | {
      kind: "notice";
      noticeKind: "backend_unavailable" | "error";
      message: string;
    };

export function CookedExperience({ submitHandler }: CookedExperienceProps) {
  const [confession, setConfession] = useState("");
  const [addressPreference, setAddressPreference] =
    useState<AddressPreference>("neutral");
  const [stage, setStage] = useState<StageState>({ kind: "idle" });

  const inFlightRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const stageSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToStage = () => {
    window.requestAnimationFrame(() => {
      stageSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  };

  const handleSubmit = async () => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    const submittedText = confession.trim();
    const submittedAddress = addressPreference;
    setStage({ kind: "loading" });
    scrollToStage();

    try {
      const outcome = await submitConfession(
        { confession: submittedText, addressPreference: submittedAddress },
        submitHandler
      );

      if (outcome.status === "success") {
        setStage({
          kind: "result",
          data: outcome.data,
          addressUsed: submittedAddress,
        });
        scrollToStage();
        return;
      }

      setStage({
        kind: "notice",
        noticeKind:
          outcome.status === "backend_unavailable"
            ? "backend_unavailable"
            : "error",
        message: outcome.message,
      });
      scrollToStage();
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleTryAgain = () => {
    setStage({ kind: "idle" });
    setConfession("");
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const handleNoticeBack = () => {
    setStage({ kind: "idle" });
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-10 pb-8 sm:pb-10 space-y-6 sm:space-y-10">
      {/* Main Above-the-Fold Hero + Confession Booth */}
      <section
        aria-label="Confession booth"
        className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start"
      >
        <HeroSection />
        <ConfessionForm
          confession={confession}
          addressPreference={addressPreference}
          isSubmitting={stage.kind === "loading"}
          textareaRef={textareaRef}
          onConfessionChange={setConfession}
          onAddressChange={setAddressPreference}
          onSubmit={handleSubmit}
        />
      </section>

      {/* Dynamic Output Stage: Loading, Result, or Error/Notice */}
      <div ref={stageSectionRef} className="scroll-mt-24">
        {stage.kind === "loading" && <LoadingExperience />}

        {stage.kind === "result" && (
          <VerdictResult
            result={stage.data}
            addressPreference={stage.addressUsed}
            onTryAgain={handleTryAgain}
          />
        )}

        {stage.kind === "notice" && (
          <BackendNotice
            kind={stage.noticeKind}
            message={stage.message}
            onRetry={handleSubmit}
            onReset={handleNoticeBack}
          />
        )}
      </div>
    </div>
  );
}
