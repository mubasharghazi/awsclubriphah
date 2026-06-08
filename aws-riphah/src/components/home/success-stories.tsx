"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const STORIES = [
  {
    id: "1",
    name: "Fatima Khan",
    role: "AWS Cloud Practitioner Certified",
    university: "Riphah International University",
    quote:
      "Joining AWS Riphah changed everything for me. The workshops gave me hands-on experience I couldn't get in class, and the community helped me get certified in just 6 weeks.",
    achievement: "Got AWS Cloud Practitioner certified",
  },
  {
    id: "2",
    name: "Ahmed Raza",
    role: "Cloud Engineer Intern",
    university: "Riphah International University",
    quote:
      "The networking sessions connected me with industry professionals. I landed my first cloud internship directly through a connection I made at one of the AWS Riphah events.",
    achievement: "Landed cloud engineering internship",
  },
  {
    id: "3",
    name: "Zara Malik",
    role: "AWS Solutions Architect Associate",
    university: "Riphah International University",
    quote:
      "The study jams and mock exam sessions were incredibly helpful. The community members were always ready to help each other. I passed my SAA exam on the first attempt!",
    achievement: "Passed AWS SAA on first attempt",
  },
];

export function SuccessStories() {
  return (
    <section className="section-padding bg-aws-navy" aria-label="Success stories">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Real outcomes from students who built their futures with AWS Riphah.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-2xl border border-aws-navy-light/50 bg-aws-navy-light/20 p-6 hover:border-aws-orange/40 transition-all"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-aws-orange text-aws-orange" />
                ))}
              </div>

              <Quote className="h-6 w-6 text-aws-orange/40 mb-3" />

              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{story.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-aws-navy-light/30">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-aws-orange/10 border border-aws-orange/20 flex items-center justify-center text-aws-orange font-bold text-sm">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{story.name}</p>
                    <p className="text-xs text-aws-orange">{story.achievement}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
