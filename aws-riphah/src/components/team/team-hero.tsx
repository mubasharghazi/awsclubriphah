"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";

export function TeamHero() {
  return (
    <section className="relative pt-28 pb-16 bg-aws-navy overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,153,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,153,0,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-aws-orange/30 bg-aws-orange/10 px-4 py-1.5 text-sm text-aws-orange mb-6">
            <Users className="h-3.5 w-3.5" />
            <span>The People Behind the Community</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Meet the <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Builders, leaders, advisors, and faculty who make AWS Student Builder Group Riphah one of Pakistan&apos;s most active student tech communities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
