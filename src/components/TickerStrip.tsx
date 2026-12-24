const TICKER_ITEMS = [
  "★ REALITY CHECK DEPARTMENT ★",
  "ZERO SUGARCOATING",
  "✦ ROAST OR CELEBRATE ✦",
  "CERTIFIED DELUSION DETECTOR",
  "★ NO ROBOT VIBES ALLOWED ★",
];

export function TickerStrip() {
  return (
    <div
      aria-hidden="true"
      className="bg-[#211D19] text-[#F6D34A] font-grotesk text-[11px] font-bold tracking-wider py-1.5 overflow-hidden border-b-[2.5px] border-[#211D19] select-none"
    >
      <div className="animate-marquee gap-8">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
          <span key={index} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
