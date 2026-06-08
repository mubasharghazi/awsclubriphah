"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";
import { Users, Calendar, UserCheck, Mic } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, Calendar, UserCheck, Mic,
};

const AUDIENCE = [
  { label: "University Students", desc: "From Riphah and universities across Pakistan" },
  { label: "AWS Beginners", desc: "Zero to cloud — all levels welcome" },
  { label: "Future Cloud Engineers", desc: "Building careers in cloud infrastructure" },
  { label: "AI & DevOps Enthusiasts", desc: "Exploring modern software practices" },
  { label: "Recruiters & Industry", desc: "Connecting with top student talent" },
  { label: "AWS Program Team", desc: "Supported by AWS globally" },
];

export function CommunityImpact() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Community <span className="gradient-text">Impact</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat, index) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 text-center"
              >
                {Icon && <Icon className="h-7 w-7 text-aws-orange mx-auto mb-3" />}
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AUDIENCE.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card"
            >
              <div className="h-2 w-2 rounded-full bg-aws-orange mt-2 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
