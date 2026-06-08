"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "aws", label: "AWS" },
  { value: "cloud-computing", label: "Cloud Computing" },
  { value: "devops", label: "DevOps" },
  { value: "ai", label: "AI" },
  { value: "career", label: "Career" },
  { value: "certification", label: "Certification" },
] as const;

const CAT_COLORS: Record<string, string> = {
  aws: "bg-aws-orange/10 text-aws-orange border-aws-orange/20",
  "cloud-computing": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  devops: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  ai: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  career: "bg-green-500/10 text-green-400 border-green-500/20",
  certification: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

export function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const count =
              cat.value === "all"
                ? BLOG_POSTS.length
                : BLOG_POSTS.filter((p) => p.category === cat.value).length;

            if (count === 0 && cat.value !== "all") return null;

            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                  activeCategory === cat.value
                    ? "bg-aws-orange text-aws-navy border-aws-orange"
                    : "border-border text-muted-foreground hover:border-aws-orange/50 hover:text-foreground bg-card"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">No posts in this category yet.</div>
        )}

        {/* Featured post (first item) */}
        {featured && (
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 rounded-2xl border border-border bg-card p-6 md:p-8 hover:border-aws-orange/50 transition-all group"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
                      CAT_COLORS[featured.category] ?? ""
                    )}
                  >
                    {featured.category.replace("-", " ")}
                  </span>
                  <Badge variant="secondary" className="text-xs">Featured</Badge>
                </div>

                <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-aws-orange transition-colors leading-snug">
                  {featured.title}
                </h2>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    {featured.author}
                  </div>
                  <span>·</span>
                  <span>{formatDate(featured.publishedAt)}</span>
                  <span>·</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime} min read
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {featured.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${featured.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm text-aws-orange font-medium hover:underline"
                >
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Rest of posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-border bg-card p-5 hover:border-aws-orange/50 transition-all group flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
                    CAT_COLORS[post.category] ?? ""
                  )}
                >
                  {post.category.replace("-", " ")}
                </span>
              </div>

              <h3 className="text-base font-semibold mb-2 group-hover:text-aws-orange transition-colors leading-snug flex-1">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {post.author}
                </div>
                <span>·</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime} min
                </div>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-xs text-aws-orange font-medium hover:underline mt-auto"
              >
                Read More <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
