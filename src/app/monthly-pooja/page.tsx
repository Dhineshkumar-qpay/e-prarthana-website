import type { Metadata } from "next";
import MonthlyPoojaDirectory from "@/components/MonthlyPoojaDirectory";

export const metadata: Metadata = {
  title: "Monthly Poojas | E-Prarthana",
  description:
    "Explore monthly Sashti, Chadurthi, Pradosham, and Ekadasi temple sevas.",
};

export default function MonthlyPoojaPage() {
  return <MonthlyPoojaDirectory />;
}
