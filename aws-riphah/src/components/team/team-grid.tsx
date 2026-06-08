"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Twitter, User } from "lucide-react";
import { TEAM } from "@/lib/data";
import type { TeamMember } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

const SECTION_ORDER = [
  { type: "founder", label: "Founder" },
  { type: "lead", label: "Current Lead" },
  { type: "girls-wing-lead", label: "Girls Wing Lead" },
  { type: "member", label: "Team Members" },
  { type: "advisor", label: "AWS Program Team Advisors" },
  { type: "faculty", label: "Faculty Support" },
] as const;

const TYPE_BADGE: Record<string, string> = {
  founder: "bg-aws-orange/10 text-aws-orange border-aws-orange/20",
  lead: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "girls-wing-lead": "bg-pink-500/10 text-pink-400 border-pink-500/20",
  member: "bg-green-500/10 text-green-400 border-green-500/20",
  advisor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  faculty: "bg-teal-500/10 text-teal-400 border-teal-500/20",
};

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl border border-border bg-card p-6 text-center hover:border-aws-orange/40 transition-all hover:shadow-lg hover:shadow-aws-orange/5"
    >
      {/* Avatar */}
      <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-aws-orange/10 border-2 border-aws-orange/20 flex items-center justify-center group-hover:border-aws-orange/50 transition-colors">
        <User className="h-10 w-10 text-aws-orange/50" />
      </div>

      {/* Name + role */}
      <h3 className="text-base font-semibold mb-1">{member.name}</h3>
      <p className="text-xs text-aws-orange font-medium mb-2 leading-snug">{member.role}</p>

      {/* Type badge */}
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mb-3 ${TYPE_BADGE[member.type]}`}
      >
        {member.type === "faculty"
          ? "Faculty"
          : member.type === "advisor"
          ? "AWS Advisor"
          : member.type === "girls-wing-lead"
          ? "Girls Wing Lead"
          : member.type.charAt(0).toUpperCase() + member.type.slice(1)}
      </span>

      {/* Bio */}
      <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
        {member.bio}
      </p>

      {/* Social links */}
      <div className="flex justify-center gap-2">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="h-7 w-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:text-aws-orange hover:bg-aws-orange/10 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
        )}
        {member.github && (
          <a
            href={member.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} GitHub`}
            className="h-7 w-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:text-aws-orange hover:bg-aws-orange/10 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
        )}
        {member.twitter && (
          <a
            href={member.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} Twitter`}
            className="h-7 w-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:text-aws-orange hover:bg-aws-orange/10 transition-colors"
          >
            <Twitter className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function TeamGrid() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        {SECTION_ORDER.map(({ type, label }) => {
          const members = TEAM.filter((m) => m.type === type);
          if (members.length === 0) return null;

          return (
            <div key={type} className="mb-16 last:mb-0">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 mb-8"
              >
                <h2 className="text-2xl font-bold">{label}</h2>
                <div className="flex-1 h-px bg-border" />
                <Badge variant="aws">{members.length}</Badge>
              </motion.div>

              <div
                className={`grid gap-6 ${
                  members.length === 1
                    ? "grid-cols-1 max-w-sm"
                    : members.length === 2
                    ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {members.map((member, index) => (
                  <MemberCard key={member.id} member={member} index={index} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
