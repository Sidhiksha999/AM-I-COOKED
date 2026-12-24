import { BurningToastArtwork } from "@/components/BurningToastArtwork";

export function HeroSection() {
  return (
    <div className="md:col-span-5 space-y-2.5 sm:space-y-4 lg:space-y-5 relative">
      {/* Mobile-only playful badge + mini toast tag so confession box stays above the fold */}
      <div className="flex sm:hidden items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-[#F6D34A] text-[#211D19] font-grotesk text-[11px] font-bold px-2 py-0.5 ink-border -rotate-2">
            100% UNFILTERED
          </span>
          <span className="font-hand text-sm font-bold text-[#E6533D]">
            zero mercy
          </span>
        </div>
        <span className="bg-[#B9A7E8] text-[#211D19] font-grotesk text-[10px] font-bold px-2 py-0.5 ink-border rotate-2">
          CASE #4092
        </span>
      </div>

      <div className="relative">
        <span className="hidden sm:block font-hand text-base text-[#3448D6] font-bold mb-1 -rotate-2">
          ↳ step right up, bestie
        </span>

        <h1 className="font-display text-[32px] sm:text-[46px] xl:text-[54px] leading-[0.95] text-[#211D19] uppercase">
          BE HONEST.
          <br />
          ARE YOU{" "}
          <span className="inline-block bg-[#E6533D] text-[#FFF5DF] px-2 py-0.5 ink-border hard-shadow-sm -rotate-1 mt-1">
            COOKED?
          </span>
        </h1>
      </div>

      <p className="text-sm sm:text-lg font-semibold text-[#211D19]/85 max-w-md leading-snug">
        Tell us what happened. We&apos;ll decide your fate.
      </p>

      {/* Full Burning Toast editorial illustration on tablet & desktop */}
      <div className="hidden sm:block">
        <BurningToastArtwork />
      </div>
    </div>
  );
}
