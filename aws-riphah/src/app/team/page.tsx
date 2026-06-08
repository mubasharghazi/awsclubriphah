import type { Metadata } from "next";
import { TeamHero } from "@/components/team/team-hero";
import { TeamGrid } from "@/components/team/team-grid";
import { JoinCta } from "@/components/home/join-cta";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the founder, leads, advisors, and faculty behind AWS Student Builder Group Riphah — the people building Pakistan's top AWS student community.",
};

export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <TeamGrid />
      <JoinCta />
    </>
  );
}
