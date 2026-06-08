"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMMUNITY_LINKS } from "@/lib/data";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-aws-navy"
      aria-label="Hero section"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,153,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,153,0,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(255,153,0,0.05) 0%, transparent 70%)" }} />

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-aws-orange/5 blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 h-96 w-96 rounded-full blur-3xl animate-float"
        style={{ background: "rgba(1,168,141,0.05)", animationDelay: "1.5s" }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-aws-orange/30 bg-aws-orange/10 px-4 py-1.5 text-sm text-aws-orange mb-6"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>First AWS Student Community in Lahore · Est. May 2025</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Build. Learn. Lead.{" "}
          <span className="gradient-text">With AWS.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8"
        >
          Join one of Pakistan&apos;s fastest-growing AWS student communities and connect with builders, industry experts, and future tech leaders.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center mb-12"
        >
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
            <Link href="/events" className="gap-2">
              Explore Events
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-6 text-sm text-gray-400"
        >
          {[
            { value: "2,000+", label: "Members" },
            { value: "20+", label: "Events" },
            { value: "30+", label: "Speakers" },
            { value: "#1", label: "AWS Community in Lahore" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <span className="font-bold text-aws-orange">{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
