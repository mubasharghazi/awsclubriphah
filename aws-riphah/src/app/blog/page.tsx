import type { Metadata } from "next";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogGrid } from "@/components/blog/blog-grid";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "AWS tutorials, cloud computing guides, DevOps tips, AI insights, and student career advice from the AWS Student Builder Group Riphah community.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
    </>
  );
}
