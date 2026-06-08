"use client";

import { motion } from "framer-motion";
import { Cloud, Users, Award, Briefcase, BookOpen, Globe } from "lucide-react";

const REASONS = [
  {
    icon: Cloud,
    title: "Hands-On AWS Learning",
    description:
      "Get direct access to AWS services, workshops, and labs. Learn by building real cloud projects with expert guidance.",
  },
  {
    icon: Users,
    title: "Grow Your Network",
    description:
      "Connect with 2,000+ fellow students, industry professionals, AWS program managers, and hiring managers.",
  },
  {
    icon: Award,
    title: "Certification Support",
    description:
      "Access study groups, bootcamps, and resources designed to help you pass AWS certifications at discounted or free rates.",
  },
  {
    icon: Briefcase,
    title: "Career Opportunities",
    description:
      "Get noticed by recruiters and companies actively scouting talent from our community events and projects.",
  },
  {
    icon: BookOpen,
    title: "Expert Speakers",
    description:
      "Learn from 30+ industry speakers — cloud architects, DevOps engineers, AI practitioners, and AWS insiders.",
  },
  {
    icon: Globe,
    title: "Global AWS Network",
    description:
      "Be part of the worldwide AWS community. Get access to global events, resources, and the official AWS Student Builder program.",
  },
];

export function WhyJoin() {
  return (
    <section className="section-padding bg-background" aria-label="Why join section">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Join <span className="gradient-text">AWS Riphah?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We&apos;re more than a study group. We&apos;re a launchpad for your cloud career.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card p-6 hover:border-aws-orange/50 hover:shadow-lg hover:shadow-aws-orange/5 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-aws-orange/10 flex items-center justify-center mb-4 group-hover:bg-aws-orange/20 transition-colors">
                <reason.icon className="h-6 w-6 text-aws-orange" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
