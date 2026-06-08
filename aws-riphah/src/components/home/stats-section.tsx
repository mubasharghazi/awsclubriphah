"use client";

import { motion } from "framer-motion";
import { Users, Calendar, UserCheck, Mic } from "lucide-react";
import { STATS } from "@/lib/data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Calendar,
  UserCheck,
  Mic,
};

export function StatsSection() {
  return (
    <section className="section-padding bg-aws-navy" aria-label="Community statistics">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Community by the <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Since May 2025, we&apos;ve grown into one of the most active student technology communities in Pakistan.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, index) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative group rounded-2xl border border-aws-navy-light/50 bg-aws-navy-light/20 p-6 text-center hover:border-aws-orange/50 transition-colors"
              >
                <div className="flex justify-center mb-4">
                  <div className="h-12 w-12 rounded-xl bg-aws-orange/10 flex items-center justify-center group-hover:bg-aws-orange/20 transition-colors">
                    {Icon && <Icon className="h-6 w-6 text-aws-orange" />}
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-aws-orange mb-1">
                  {stat.label}
                </div>
                {stat.description && (
                  <div className="text-xs text-gray-500">{stat.description}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
