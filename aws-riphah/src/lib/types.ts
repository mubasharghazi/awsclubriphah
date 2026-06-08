export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: "workshop" | "bootcamp" | "meetup" | "community-day" | "networking";
  status: "upcoming" | "past";
  attendees?: number;
  meetupLink?: string;
  registrationLink?: string;
  coverImage?: string;
  speakers?: string[];
  tags: string[];
  slug: string;
}

export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  image?: string;
  linkedin?: string;
  twitter?: string;
  topics: string[];
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  type: "founder" | "lead" | "girls-wing-lead" | "member" | "advisor" | "faculty";
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  coverImage?: string;
  category: "aws" | "cloud-computing" | "devops" | "ai" | "career" | "certification";
  tags: string[];
  readTime: number;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  eventId?: string;
  eventName?: string;
  category: "workshop" | "bootcamp" | "meetup" | "community-day" | "certification" | "networking";
  date: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
  type: "community" | "sponsor" | "university" | "industry";
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
  description?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
