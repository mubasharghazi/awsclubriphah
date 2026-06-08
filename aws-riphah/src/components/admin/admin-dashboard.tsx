import Link from "next/link";
import { ArrowRight, Calendar, FileText, Image as ImageIcon, Users, BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const DASHBOARD_CARDS = [
  { label: "Events", value: "6", icon: Calendar, href: "/admin/events" },
  { label: "Blog Posts", value: "6", icon: FileText, href: "/admin/blog" },
  { label: "Gallery Items", value: "6", icon: ImageIcon, href: "/admin/gallery" },
  { label: "Team Members", value: "10", icon: Users, href: "/admin/team" },
];

const QUICK_LINKS = [
  { label: "Manage Events", href: "/admin/events" },
  { label: "Update Gallery", href: "/admin/gallery" },
  { label: "Edit Blog", href: "/admin/blog" },
  { label: "Review Settings", href: "/admin/settings" },
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-aws-navy-light/40 bg-gradient-to-br from-aws-navy via-aws-navy-light/40 to-background p-6 md:p-8 shadow-xl shadow-black/10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-aws-orange/30 bg-aws-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-aws-orange mb-4">
              Admin overview
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              AWS Riphah admin panel
            </h1>
            <p className="text-sm md:text-base text-gray-300">
              Manage events, content, team pages, and site settings from one place.
            </p>
          </div>
          <Button asChild className="w-full md:w-auto">
            <Link href="/">
              Back to site
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        {DASHBOARD_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-aws-orange/40 hover:shadow-lg hover:shadow-aws-orange/5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-11 w-11 rounded-xl bg-aws-orange/10 flex items-center justify-center group-hover:bg-aws-orange/20 transition-colors">
                  <Icon className="h-5 w-5 text-aws-orange" />
                </div>
                <BarChart2 className="h-4 w-4 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-3xl font-bold text-foreground">{card.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{card.label}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold mb-4">Quick actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground hover:border-aws-orange/40 hover:text-aws-orange transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-lg font-semibold mb-4">Ready for Vercel</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            The public site now uses the provided community links, removes placeholder profile URLs, and includes subtle hover motion on the main sections.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            If you want the admin area expanded later, this can be wired to Supabase or another CMS without changing the public pages.
          </p>
        </div>
      </div>
    </div>
  );
}
