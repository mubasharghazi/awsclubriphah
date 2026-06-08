"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Image as ImageIcon,
  FileText,
  Users,
  BarChart2,
  Handshake,
  Settings,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/team", label: "Team Members", icon: Users },
  { href: "/admin/stats", label: "Statistics", icon: BarChart2 },
  { href: "/admin/partners", label: "Partners", icon: Handshake },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 flex-col bg-aws-navy border-r border-aws-navy-light/30 z-40">
        <div className="p-5 border-b border-aws-navy-light/30">
          <Logo size="sm" />
          <p className="text-xs text-gray-500 mt-1 ml-0.5">Admin Panel</p>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href) && !item.exact
                ? pathname.startsWith(item.href)
                : false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-aws-orange text-aws-navy"
                    : "text-gray-400 hover:text-white hover:bg-aws-navy-light/50"
                )}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-aws-navy-light/30">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-aws-navy-light/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-aws-navy border-b border-aws-navy-light/30 flex items-center justify-between px-4 z-40">
        <Logo size="sm" />
        <span className="text-xs text-gray-400 bg-aws-navy-light/40 px-2 py-1 rounded">Admin</span>
      </div>
    </>
  );
}
