"use client";

import { motion } from "framer-motion";
import { Linkedin, User } from "lucide-react";
import { SPEAKERS } from "@/lib/data";

export function FeaturedSpeakers() {
  const featured = SPEAKERS.filter((s) => s.featured);

  return (
    <section className="section-padding bg-background" aria-label="Featured speakers">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Speakers</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Learn from 30+ industry experts, AWS insiders, and community leaders who have shared their knowledge with our members.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((speaker, index) => (
            <motion.div
              key={speaker.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card p-6 hover:border-aws-orange/50 transition-all text-center"
            >
              {/* Avatar */}
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-aws-orange/10 border-2 border-aws-orange/20 flex items-center justify-center group-hover:border-aws-orange/50 transition-colors">
                <User className="h-10 w-10 text-aws-orange/60" />
              </div>

              <h3 className="text-lg font-semibold mb-1">{speaker.name}</h3>
              <p className="text-sm text-aws-orange font-medium mb-1">{speaker.title}</p>
              <p className="text-xs text-muted-foreground mb-3">{speaker.company}</p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                {speaker.bio}
              </p>

              <div className="flex flex-wrap justify-center gap-1 mb-4">
                {speaker.topics.slice(0, 2).map((topic) => (
                  <span
                    key={topic}
                    className="text-xs px-2 py-0.5 rounded-full bg-aws-orange/10 text-aws-orange border border-aws-orange/20"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {speaker.linkedin && (
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${speaker.name} on LinkedIn`}
                  className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-aws-orange transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
