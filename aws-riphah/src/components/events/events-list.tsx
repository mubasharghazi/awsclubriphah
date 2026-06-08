"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ExternalLink, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { EVENTS } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import type { Event } from "@/lib/types";

const TYPE_COLORS: Record<string, string> = {
  workshop: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  bootcamp: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  meetup: "bg-green-500/10 text-green-400 border-green-500/20",
  "community-day": "bg-aws-orange/10 text-aws-orange border-aws-orange/20",
  networking: "bg-teal-500/10 text-teal-400 border-teal-500/20",
};

function EventCard({ event, index }: { event: Event; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-border bg-card hover:border-aws-orange/50 transition-all hover:shadow-lg hover:shadow-aws-orange/5 overflow-hidden group"
    >
      {/* Color bar */}
      <div
        className={`h-1 w-full ${
          event.status === "upcoming" ? "bg-aws-orange" : "bg-muted"
        }`}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
              TYPE_COLORS[event.type] ?? ""
            }`}
          >
            {event.type.replace("-", " ")}
          </span>
          <Badge variant={event.status === "upcoming" ? "aws" : "secondary"}>
            {event.status === "upcoming" ? "Upcoming" : "Past"}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold mb-2 group-hover:text-aws-orange transition-colors leading-snug">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
          {event.description}
        </p>

        {/* Meta */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-aws-orange flex-shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-aws-orange flex-shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-aws-orange flex-shrink-0" />
            <span>{event.location}</span>
          </div>
          {event.attendees && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4 text-aws-orange flex-shrink-0" />
              <span>{event.attendees.toLocaleString()} attendees</span>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {event.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        {event.registrationLink && event.status === "upcoming" && (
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
        {event.meetupLink && event.status === "upcoming" && !event.registrationLink && (
          <Button size="sm" variant="outline" className="w-full" asChild>
            <a href={event.meetupLink} target="_blank" rel="noopener noreferrer">
              View on Meetup <ExternalLink className="ml-1 h-3.5 w-3.5" />
            </a>
          </Button>
        )}
      </div>
    </motion.div>
  );
}

export function EventsList() {
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        {/* Summary strip */}
        <div className="flex flex-wrap gap-4 mb-10">
          {[
            { label: "Total Events", value: EVENTS.length },
            { label: "Upcoming", value: upcoming.length },
            { label: "Past Events", value: past.length },
            { label: "Total Attendees", value: "1,500+" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2"
            >
              <span className="text-lg font-bold text-aws-orange">{s.value}</span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        <Tabs defaultValue="upcoming">
          <TabsList className="mb-8 bg-card border border-border h-auto p-1">
            <TabsTrigger value="upcoming" className="px-6 py-2">
              Upcoming ({upcoming.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="px-6 py-2">
              Past Events ({past.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcoming.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No upcoming events right now. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcoming.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
