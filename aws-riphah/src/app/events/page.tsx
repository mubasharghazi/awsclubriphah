import type { Metadata } from "next";
import { EventsHero } from "@/components/events/events-hero";
import { EventsList } from "@/components/events/events-list";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore upcoming and past AWS workshops, bootcamps, community days, and networking sessions organized by AWS Student Builder Group Riphah in Lahore.",
};

export default function EventsPage() {
  return (
    <>
      <EventsHero />
      <EventsList />
    </>
  );
}
