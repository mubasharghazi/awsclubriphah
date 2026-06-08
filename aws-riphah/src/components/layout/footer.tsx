import Link from "next/link";
import { Linkedin, Instagram, Youtube, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { COMMUNITY_LINKS } from "@/lib/data";

const FOOTER_LINKS = {
  community: [
    { label: "About Us", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "Team", href: "/team" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
  ],
  resources: [
    { label: "AWS Free Tier", href: "https://aws.amazon.com/free", external: true },
    { label: "AWS Training", href: "https://aws.amazon.com/training", external: true },
    { label: "AWS Certifications", href: "https://aws.amazon.com/certification", external: true },
    { label: "AWS re:Skill", href: "https://reskill.aws", external: true },
  ],
  connect: [
    { label: "Join WhatsApp", href: COMMUNITY_LINKS.whatsapp, external: true },
    { label: "Meetup Events", href: COMMUNITY_LINKS.meetup, external: true },
    { label: "Contact Us", href: "/contact" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Linkedin, href: COMMUNITY_LINKS.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: COMMUNITY_LINKS.instagram, label: "Instagram" },
  { icon: Youtube, href: COMMUNITY_LINKS.youtube, label: "YouTube" },
  { icon: MessageCircle, href: COMMUNITY_LINKS.whatsapp, label: "WhatsApp" },
];

export function Footer() {
  return (
    <footer className="bg-aws-navy-dark border-t border-aws-navy-light/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo size="md" />
            </div>
            <p className="text-sm text-gray-400 max-w-xs mb-4">
              Pakistan&apos;s fastest-growing AWS student community at Riphah International University, Lahore. Founded May 2025.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="h-8 w-8 flex items-center justify-center rounded-md bg-aws-navy-light/50 text-gray-400 hover:text-aws-orange hover:bg-aws-navy-light transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Community</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-aws-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-aws-orange transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Connect</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.connect.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-400 hover:text-aws-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-aws-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-aws-navy-light/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} AWS Student Builder Group Riphah. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Founded by{" "}
            <span className="text-aws-orange">Mubashar Ghazi</span> · May 2025 · Lahore, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
