import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toaster";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://awsriphah.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AWS Student Builder Group Riphah | Cloud Community Pakistan",
    template: "%s | AWS Student Builder Group Riphah",
  },
  description:
    "Join AWS Student Builder Group Riphah — Pakistan's fastest-growing AWS student community at Riphah International University, Lahore. 2,000+ members, 20+ events, 30+ industry speakers.",
  keywords: [
    "aws riphah",
    "aws student builder group riphah",
    "aws student builders pakistan",
    "aws student community lahore",
    "aws cloud club riphah",
    "aws community lahore",
    "aws workshops lahore",
    "aws events lahore",
    "cloud computing community pakistan",
    "aws meetup lahore",
    "riphah international university cloud community",
  ],
  authors: [{ name: "Mubashar Ghazi" }],
  creator: "AWS Student Builder Group Riphah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "AWS Student Builder Group Riphah",
    title: "AWS Student Builder Group Riphah | Cloud Community Pakistan",
    description:
      "Pakistan's fastest-growing AWS student community. Build. Learn. Lead. With AWS.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AWS Student Builder Group Riphah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AWS Student Builder Group Riphah",
    description: "Pakistan's fastest-growing AWS student community.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <GoogleAnalytics />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
