import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { MissionVision } from "@/components/about/mission-vision";
import { FounderStory } from "@/components/about/founder-story";
import { CommunityImpact } from "@/components/about/community-impact";
import { JoinCta } from "@/components/home/join-cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the story behind AWS Student Builder Group Riphah — how one student from Lahore founded Pakistan's fastest-growing AWS student community in May 2025.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <FounderStory />
      <CommunityImpact />
      <JoinCta />
    </>
  );
}
