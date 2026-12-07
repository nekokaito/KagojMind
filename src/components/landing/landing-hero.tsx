"use client";

import { TranslatedText } from "@/components/i18n/translated-text";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, FileText, Layers3, MessageSquare, Play } from "lucide-react";

type LandingHeroProps = {
  user: { id: string; email?: string } | null;
  authLoading: boolean;
  children: ReactNode;
};

const highlights = [
  { icon: FileText, key: "landing.valueDocuments" },
  { icon: MessageSquare, key: "landing.highlightTwo" },
  { icon: Layers3, key: "landing.valueSearch" },
] as const;

export function LandingHero({ user, authLoading, children }: LandingHeroProps) {
  return (
    <section className="paper-hero relative mx-auto grid max-w-[1440px] items-center gap-5 px-6 pb-8 pt-10 sm:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-0 lg:px-20 lg:pb-5 lg:pt-8">
      <div className="relative z-10 min-w-0 lg:pl-4">
        <h1 className="paper-heading max-w-[580px] text-[clamp(2.3rem,4.2vw,4.2rem)] font-bold leading-[1.12] tracking-tight">
          <TranslatedText k="landing.heroTitle" />{" "}
          <span className="paper-underline"><TranslatedText k="landing.heroHighlight" /></span>
        </h1>
        <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          <TranslatedText k="landing.heroDescription" />
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={user ? "/assistant" : "/register"} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <TranslatedText k="landing.start" /><ArrowRight className="size-4" />
          </Link>
          <a href="#product-demo" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary">
            <Play className="size-4" /><TranslatedText k="landing.demo" />
          </a>
          {user && !authLoading && (
            <Link href="/dashboard" className="inline-flex min-h-12 items-center px-3 text-sm font-medium text-primary hover:underline"><TranslatedText k="landing.openDashboard" /></Link>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          {highlights.map(({ icon: Icon, key }) => (
            <div key={key} className="flex items-center gap-2 text-xs font-medium sm:text-sm">
              <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <TranslatedText k={key} />
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-auto w-full min-w-0">{children}</div>
    </section>
  );
}
