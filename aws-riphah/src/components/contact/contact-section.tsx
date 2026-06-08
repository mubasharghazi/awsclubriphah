"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Linkedin, Instagram, Youtube, Mail, MapPin, ExternalLink, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { COMMUNITY_LINKS } from "@/lib/data";

const SOCIAL_LINKS = [
  { icon: Linkedin, label: "LinkedIn", handle: "awsclubriphah", href: COMMUNITY_LINKS.linkedin, color: "hover:text-blue-400" },
  { icon: Instagram, label: "Instagram", handle: "@awsclubriphah", href: COMMUNITY_LINKS.instagram, color: "hover:text-pink-400" },
  { icon: Youtube, label: "YouTube", handle: "AWS Cloud Club Riphah", href: COMMUNITY_LINKS.youtube, color: "hover:text-red-400" },
  { icon: MessageCircle, label: "WhatsApp Community", handle: "Join Group", href: COMMUNITY_LINKS.whatsapp, color: "hover:text-green-400" },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — wire up to Supabase or email API later
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-2">Let&apos;s Connect</h2>
            <p className="text-muted-foreground mb-8">
              Whether you want to join the community, speak at an event, partner with us, or just say hello — we&apos;re here.
            </p>

            {/* Quick links */}
            <div className="space-y-4 mb-10">
              <a
                href={COMMUNITY_LINKS.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-aws-orange/50 transition-all group"
              >
                <div className="h-10 w-10 rounded-lg bg-aws-orange/10 flex items-center justify-center group-hover:bg-aws-orange/20 transition-colors">
                  <ExternalLink className="h-5 w-5 text-aws-orange" />
                </div>
                <div>
                  <p className="font-medium text-sm">Join on Meetup</p>
                  <p className="text-xs text-muted-foreground">RSVP to upcoming events</p>
                </div>
              </a>

              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-aws-orange/50 transition-all group"
              >
                <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageCircle className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-sm">WhatsApp Community</p>
                  <p className="text-xs text-muted-foreground">2,000+ members · Daily updates</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
                <div className="h-10 w-10 rounded-lg bg-aws-orange/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-aws-orange" />
                </div>
                <div>
                  <p className="font-medium text-sm">Location</p>
                  <p className="text-xs text-muted-foreground">Riphah International University, Lahore, Pakistan</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
                <div className="h-10 w-10 rounded-lg bg-aws-orange/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-aws-orange" />
                </div>
                <div>
                  <p className="font-medium text-sm">Email</p>
                  <p className="text-xs text-muted-foreground">awsriphah@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <h3 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wide">
              Follow Us
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 p-3 rounded-xl border border-border bg-card transition-colors group ${social.color}`}
                >
                  <social.icon className="h-4 w-4 text-muted-foreground group-hover:text-inherit transition-colors" />
                  <div>
                    <p className="text-xs font-medium">{social.label}</p>
                    <p className="text-xs text-muted-foreground">{social.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="h-14 w-14 text-aws-orange mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. We&apos;ll get back to you within 24–48 hours.
                  </p>
                  <Button
                    className="mt-6"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="name">Your Name</Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Ahmed Raza"
                          required
                          minLength={2}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="ahmed@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Speaking opportunity / Sponsorship / General inquiry"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us what you have in mind..."
                        rows={5}
                        required
                        minLength={10}
                        className="resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="h-4 w-4" />
                          Send Message
                        </span>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
