import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventDetails from "@/components/EventDetails";
import { SACRED_EVENTS } from "@/data/sacredEvents";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SACRED_EVENTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = SACRED_EVENTS.find((item) => item.slug === slug);

  if (!event) {
    return { title: "Sacred Events | E-Prarthana" };
  }

  return {
    title: `${event.eventname} | E-Prarthana`,
    description: event.eventdescription,
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = SACRED_EVENTS.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return <EventDetails event={event} />;
}
