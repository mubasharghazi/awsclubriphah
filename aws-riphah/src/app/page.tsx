import { Hero } from "@/components/home/hero";
import { StatsSection } from "@/components/home/stats-section";
import { WhyJoin } from "@/components/home/why-join";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { FeaturedSpeakers } from "@/components/home/featured-speakers";
import { SuccessStories } from "@/components/home/success-stories";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { FaqSection } from "@/components/home/faq-section";
import { JoinCta } from "@/components/home/join-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <WhyJoin />
      <UpcomingEvents />
      <FeaturedSpeakers />
      <SuccessStories />
      <GalleryPreview />
      <FaqSection />
      <JoinCta />
    </>
  );
}
