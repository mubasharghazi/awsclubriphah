"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
}

const SIZES = {
  sm: { img: 28, text: "text-xs", sub: "text-[10px]" },
  md: { img: 36, text: "text-sm", sub: "text-[11px]" },
  lg: { img: 44, text: "text-base", sub: "text-xs" },
  xl: { img: 56, text: "text-lg", sub: "text-sm" },
};

/** Inline logo — used in navbar, footer, etc. */
export function Logo({
  className,
  showText = true,
  size = "md",
  href = "/",
}: LogoProps) {
  const s = SIZES[size];

  const content = (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      {/* Strict fixed-size box — prevents image from expanding */}
      <div
        className="flex-shrink-0 rounded-lg overflow-hidden"
        style={{ width: s.img, height: s.img, minWidth: s.img, minHeight: s.img }}
      >
        <Image
          src="/logo.png"
          alt="AWS Student Builder Group Riphah logo"
          width={s.img}
          height={s.img}
          className="object-contain w-full h-full"
          priority
        />
      </div>

      {showText && (
        <div className="leading-tight">
          <span className={cn("block font-bold tracking-tight text-white", s.text)}>
            AWS Student Builder
          </span>
          <span className={cn("block font-medium text-aws-orange", s.sub)}>
            Group Riphah
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} aria-label="AWS Student Builder Group Riphah — Home">
        {content}
      </Link>
    );
  }

  return content;
}

/** Full centered logo — used in 404 page */
export function LogoFull({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div style={{ width: 100, height: 100 }}>
        <Image
          src="/logo.png"
          alt="AWS Student Builder Group Riphah"
          width={100}
          height={100}
          className="object-contain w-full h-full"
          priority
        />
      </div>
    </div>
  );
}
