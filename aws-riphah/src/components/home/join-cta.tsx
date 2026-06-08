"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMMUNITY_LINKS } from "@/lib/data";

export function JoinCta() {
  return (
    <section className="section-padding bg-aws-navy relative overflow-hidden" aria-label="Join community CTA">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,153,0,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(1,168,141,0.3) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 container mx-auto container-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-aws-orange/30 bg-aws-orange/10 px-4 py-1.5 text-sm text-aws-orange mb-6">
            <Users className="h-3.5 w-3.5" />
            <span>Join 2,000+ students already building their future with AWS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Don&apos;t Miss the{" "}
            <span className="gradient-text">Next Opportunity</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
            Thousands of students have attended our workshops, community events, bootcamps, and networking sessions.
            The next one could change your career.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" asChild>
              <Link
                href={COMMUNITY_LINKS.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <Users className="h-5 w-5" />
                Join Community
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Community
              </a>
            </Button>
            <Button size="xl" variant="ghost" asChild>
              <Link href="/events" className="gap-2 text-gray-300 hover:text-white">
                Explore Events
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
