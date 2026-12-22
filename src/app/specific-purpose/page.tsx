import type { Metadata } from "next";
import SpecificPurposeDirectory from "@/components/SpecificPurposeDirectory";

export const metadata: Metadata = {
  title: "Specific Purpose Pooja | E-Prarthana",
  description:
    "Explore temple poojas for traditional Hindu pooja purposes and book an offering.",
};

export default function SpecificPurposePage() {
  return <SpecificPurposeDirectory />;
}
