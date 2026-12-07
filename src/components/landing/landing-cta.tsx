"use client";

import { TranslatedText } from "@/components/i18n/translated-text";

import Link from "next/link";
import { ArrowRight } from "lucide-react";


export function LandingCTA() {

  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-secondary px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            <TranslatedText k="landing.ctaTitle" />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            <TranslatedText k="landing.ctaDescription" />
          </p>
          <Link
            href="/assistant"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <TranslatedText k="landing.start" />
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
