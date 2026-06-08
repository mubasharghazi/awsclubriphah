"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EVENTS } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const TYPE_COLORS: Record<string, string> = {
  workshop: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  bootcamp: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  meetup: "bg-green-500/10 text-green-400 border-green-500/20",
  "community-day": "bg-aws-orange/10 text-aws-orange border-aws-orange/20",
  networking: "bg-teal-500/10 text-teal-400 border-teal-500/20",
};

export function UpcomingEvents() {
  const upcomingEvents = EVENTS.filter((e) => e.status === "upcoming").slice(0, 3);

  return (
    <section className="section-padding bg-aws-navy" aria-label="Upcoming events">
      <div className="container mx-auto container-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Upcoming <span className="gradient-text">Events</span>
            </h2>
            <p className="text-gray-400">Don&apos;t miss the next opportunity to learn and connect.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/events">
              View All Events <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full bg-aws-navy-light/30 border-aws-navy-light/50 hover:border-aws-orange/50 transition-all hover:shadow-lg hover:shadow-aws-orange/5 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${TYPE_COLORS[event.type] ?? ""}`}
                    >
                      {event.type.replace("-", " ")}
                    </span>
                    <Badge variant="aws" className="text-xs">Upcoming</Badge>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-aws-orange transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 flex-1 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="h-4 w-4 text-aws-orange flex-shrink-0" />
                      <span>{formatDate(event.date)} · {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="h-4 w-4 text-aws-orange flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {event.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-aws-navy text-gray-400 border border-aws-navy-light/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {event.registrationLink && (
                    <Button size="sm" className="w-full" asChild>
                      <a
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register Now <ExternalLink className="ml-1 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
