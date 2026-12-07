"use client";

import { TranslatedText } from "@/components/i18n/translated-text";

import Link from "next/link";
import { type ReactNode } from "react";
import { ArrowRight, LayoutDashboard, Check } from "lucide-react";


type LandingUser = { id: string; email?: string };

type LandingHeroProps = {
  user: LandingUser | null;
  authLoading: boolean;
  children: ReactNode;
};

const highlights = [
  "landing.highlightOne",
  "landing.highlightTwo",
  "landing.highlightThree",
] as const;


export function LandingHero({
  user,
  authLoading,
  children,
}: LandingHeroProps) {

  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-32 lg:pt-32">
      <div className="relative z-10"
      >
        <h1
          className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
        >
          <TranslatedText k="landing.heroTitle" />{" "}
          <span className="text-primary">
            <TranslatedText k="landing.heroHighlight" />
          </span>
        </h1>

        <p
          className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
        >
          <TranslatedText k="landing.heroDescription" />
        </p>

        <div
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/assistant"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <TranslatedText k="landing.start" />
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {!user && !authLoading && (
            <Link
              href="/register"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              <TranslatedText k="landing.createAccount" />
            </Link>
          )}

          {user && (
            <Link
              href="/dashboard"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              <LayoutDashboard className="size-4" />
              <TranslatedText k="landing.openDashboard" />
            </Link>
          )}
        </div>

        <div
          className="mt-8 flex flex-wrap gap-x-5 gap-y-3"
        >
          {highlights.map((key) => (
            <div
              key={key}
              className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm"
            >
              <Check className="size-4 shrink-0 text-primary" />
              <TranslatedText k={key} />
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
        {children}
      </div>
    </section>
  );
}
