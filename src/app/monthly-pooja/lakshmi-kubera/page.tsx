import type { Metadata } from "next";
import EventDetails from "@/components/EventDetails";
import type { SacredEvent } from "@/data/sacredEvents";

export const metadata: Metadata = {
  title: "Monthly Lakshmi Kubera Pooja | E-Prarthana",
  description:
    "Book a monthly Lakshmi Kubera Pooja with family Sankalpam and billing details.",
};

const monthlyLakshmiKuberaPooja: SacredEvent = {
  slug: "monthly-lakshmi-kubera",
  eventname: "Monthly Lakshmi Kubera Pooja",
  eventimage: "/images/packages/lakshmi-kubera-pooja.jpg",
  eventdate: "Every Amavasai",
  eventdescription:
    "Monthly Lakshmi Kubera Pooja with family Sankalpam for prosperity and wellbeing.",
  deity: "Goddess Lakshmi & Lord Kubera",
  about:
    "Offer your family’s prayers through a monthly Lakshmi Kubera Pooja. Include your Gothram and Nakshatram Sankalpam and receive the blessings of this sacred seva.",
  notice:
    "This monthly seva is scheduled on Amavasai. Enter billing and recipient details below to continue.",
  packageTitle: "Monthly Lakshmi Kubera Pooja",
  packageDescription:
    "Monthly family Sankalpam and Lakshmi Kubera Archana at the Rathnamangalam shrine.",
  packagePrice: 1200,
  temples: [
    {
      id: "lakshmi-kubera-rathnamangalam",
      name: "Sri Lakshmi Kubera Temple",
      city: "Rathnamangalam, Chennai",
      area: "Rathnamangalam",
      price: 1200,
      description:
        "Monthly Lakshmi Kubera Archana with your family’s prayer intentions.",
    },
  ],
};

export default function MonthlyLakshmiKuberaPage() {
  return <EventDetails event={monthlyLakshmiKuberaPooja} />;
}
