import { CookedExperience } from "@/components/CookedExperience";
import { Footer } from "@/components/Footer";
import { InfoSections } from "@/components/InfoSections";
import { Navbar } from "@/components/Navbar";
import { TickerStrip } from "@/components/TickerStrip";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <TickerStrip />
      <main className="flex-1">
        <CookedExperience />
        <InfoSections />
      </main>
      <Footer />
    </div>
  );
}
