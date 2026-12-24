import { notFound } from "next/navigation";
import { DevVerdictsHarness } from "@/components/DevVerdictsHarness";

export default function DevVerdictsPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DevVerdictsHarness />;
}
