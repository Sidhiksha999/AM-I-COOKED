export function Footer() {
  return (
    <footer className="border-t-[2.5px] border-[#211D19] bg-[#211D19] text-[#FFF5DF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="font-grotesk text-sm font-bold text-[#F6D34A]">
          Made with questionable judgment and excellent Wi-Fi.
        </p>
        <p className="font-grotesk text-xs text-[#FFF5DF]/75">
          For entertainment purposes only — not therapy, legal, medical, or
          financial advice.
        </p>
      </div>
    </footer>
  );
}
