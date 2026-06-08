"use client";

import { motion } from "framer-motion";
import { Linkedin, User, CheckCircle2 } from "lucide-react";
import { COMMUNITY_LINKS } from "@/lib/data";

const MILESTONES = [
  { date: "May 2025", event: "AWS Student Builder Group Riphah founded by Mubashar Ghazi" },
  { date: "June 2025", event: "First workshop organized — 150+ student attendees" },
  { date: "August 2025", event: "Reached 500 community members" },
  { date: "October 2025", event: "Crossed 1,000 members and 10 events" },
  { date: "November 2025", event: "Hosted first AWS Community Day in Lahore" },
  { date: "2026", event: "2,000+ members · 20+ events · 30+ industry speakers" },
];

export function FounderStory() {
  return (
    <section className="section-padding bg-aws-navy">
      <div className="container mx-auto container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Founder card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl border border-aws-orange/20 bg-aws-navy-light/30 p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-20 w-20 rounded-full bg-aws-orange/10 border-2 border-aws-orange/30 flex items-center justify-center">
                  <User className="h-10 w-10 text-aws-orange/60" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Mubashar Ghazi</h3>
                  <p className="text-aws-orange text-sm font-medium">Founder</p>
                  <p className="text-gray-400 text-xs">Regional Lead, AWS Communities Lahore</p>
                </div>
              </div>

              <blockquote className="text-gray-300 leading-relaxed italic mb-6 border-l-2 border-aws-orange pl-4">
                &ldquo;I started AWS Student Builder Group Riphah because I wanted every student in Pakistan to have access to the same opportunities I was discovering in the AWS ecosystem. Cloud skills are the great equalizer — they don&apos;t care where you went to school or what your background is. They care about what you can build.&rdquo;
              </blockquote>

              <a
                href={COMMUNITY_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-aws-orange hover:underline"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white mb-8">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <div className="space-y-4">
              {MILESTONES.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="h-5 w-5 text-aws-orange" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-aws-orange uppercase tracking-wide">
                      {milestone.date}
                    </span>
                    <p className="text-sm text-gray-300 mt-0.5">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
