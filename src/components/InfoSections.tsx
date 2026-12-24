import { VERDICT_CONFIGS, VERDICT_ORDER } from "@/lib/verdicts";

export function InfoSections() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="scroll-mt-24 pt-8 border-t-[2.5px] border-dashed border-[#211D19]/35 space-y-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-hand text-base font-bold text-[#3448D6] block -rotate-1">
              ↳ the science (not really)
            </span>
            <h2
              id="how-heading"
              className="font-display text-2xl sm:text-3xl text-[#211D19] uppercase"
            >
              HOW IT WORKS
            </h2>
          </div>
          <span className="bg-[#FFF5DF] ink-border px-3 py-1 font-grotesk text-xs font-bold rotate-1">
            3 STEPS • 5 POSSIBLE FATES
          </span>
        </div>

        {/* 3 Editorial Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#FFF5DF] ink-border hard-shadow p-5 space-y-2">
            <span className="inline-block bg-[#F6D34A] ink-border px-2.5 py-0.5 font-display text-xs">
              01
            </span>
            <h3 className="font-display text-lg uppercase">Spill the tea</h3>
            <p className="text-sm font-medium text-[#211D19]/85 leading-relaxed">
              Type whatever disaster—or quiet flex—you walked into. No essay
              required, just the unfiltered context.
            </p>
          </div>

          <div className="bg-[#F3B49A] ink-border hard-shadow p-5 space-y-2">
            <span className="inline-block bg-[#FFF5DF] ink-border px-2.5 py-0.5 font-display text-xs">
              02
            </span>
            <h3 className="font-display text-lg uppercase">Pick your tone</h3>
            <p className="text-sm font-medium text-[#211D19]/90 leading-relaxed">
              Choose Girl, Boy, or Neutral so the group-chat energy lands right
              when we break down your situation.
            </p>
          </div>

          <div className="bg-[#B9A7E8] ink-border hard-shadow p-5 space-y-2">
            <span className="inline-block bg-[#211D19] text-[#FFF5DF] ink-border px-2.5 py-0.5 font-display text-xs">
              03
            </span>
            <h3 className="font-display text-lg uppercase">Accept your fate</h3>
            <p className="text-sm font-medium text-[#211D19]/90 leading-relaxed">
              We either roast you gently, declare an emergency, or hype you up
              across five official heat tiers.
            </p>
          </div>
        </div>

        {/* 5-Tier Verdict Scale Legend */}
        <div className="bg-[#FFF5DF] ink-border hard-shadow p-5 space-y-3">
          <span className="font-grotesk text-xs font-bold uppercase tracking-wider text-[#211D19]/75 block">
            The Official Cook-O-Meter Scale
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {VERDICT_ORDER.map((key) => {
              const cfg = VERDICT_CONFIGS[key];
              return (
                <div
                  key={key}
                  className={`${cfg.cardBgClass} ${cfg.cardTextClass} ink-border p-3 space-y-1.5`}
                >
                  <div className="font-display text-xs uppercase leading-tight">
                    {cfg.label}
                  </div>
                  <p className="text-xs font-medium opacity-90 leading-snug">
                    {cfg.shortDesc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-24 bg-[#211D19] text-[#FFF5DF] ink-border hard-shadow-lg p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div className="md:col-span-8 space-y-3">
          <span className="inline-block bg-[#E6533D] text-[#FFF5DF] font-grotesk text-[11px] font-bold px-2.5 py-0.5 uppercase tracking-wider">
            About the council
          </span>
          <h2 id="about-heading" className="font-display text-2xl sm:text-3xl uppercase">
            BUILT LIKE THE GROUP CHAT, NOT A CORPORATE HELP DESK.
          </h2>
          <p className="text-sm sm:text-base text-[#FFF5DF]/85 leading-relaxed max-w-2xl">
            &ldquo;am i cooked?&rdquo; exists for the 2 a.m. spirals, accidental
            likes, last-minute exam panics, and unexpected wins that deserve an
            honest reaction instead of robotic polite advice.
          </p>
        </div>

        <div className="md:col-span-4 bg-[#F6D34A] text-[#211D19] ink-border p-4 rotate-1 space-y-1.5">
          <span className="font-hand text-sm font-bold text-[#E6533D] block">
            ↳ house rules
          </span>
          <ul className="font-grotesk text-xs font-bold space-y-1">
            <li>• Zero sugarcoating</li>
            <li>• Celebrate real wins hard</li>
            <li>• No account required</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
