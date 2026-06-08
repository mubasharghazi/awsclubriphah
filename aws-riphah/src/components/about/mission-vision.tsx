"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

export function MissionVision() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Our Mission",
              color: "text-aws-orange",
              bg: "bg-aws-orange/10",
              border: "border-aws-orange/20",
              text: "To make cloud computing accessible to every student in Pakistan by providing hands-on learning, community support, and direct connections to the global AWS ecosystem.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              color: "text-blue-400",
              bg: "bg-blue-500/10",
              border: "border-blue-500/20",
              text: "A Pakistan where every university student has the knowledge, skills, and network needed to lead the next generation of cloud innovation.",
            },
            {
              icon: Heart,
              title: "Our Values",
              color: "text-teal-400",
              bg: "bg-teal-500/10",
              border: "border-teal-500/20",
              text: "Inclusive community. Continuous learning. Practical skills. Peer support. Industry connection. Giving back to the next wave of builders.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`rounded-2xl border ${item.border} ${item.bg} p-8`}
            >
              <div className={`h-12 w-12 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center mb-4`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <h2 className="text-xl font-bold mb-3">{item.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
