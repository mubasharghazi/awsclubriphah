import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoFull } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-aws-navy flex flex-col items-center justify-center text-center px-4">
      <LogoFull className="mb-8 opacity-60" />
      <h1 className="text-8xl font-bold text-aws-orange mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-3">Page Not Found</h2>
      <p className="text-gray-400 max-w-sm mb-8">
        This page doesn&apos;t exist — but your cloud journey doesn&apos;t have to stop here.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/events">View Events</Link>
        </Button>
      </div>
    </div>
  );
}
