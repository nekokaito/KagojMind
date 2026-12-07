"use client";

import { TranslatedText } from "@/components/i18n/translated-text";

import {
  FileText,
  Search,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";


const features = [
  {
    icon: FileText,
    title: "landing.featureSummaryTitle",
    description: "landing.featureSummaryDescription",
  },
  {
    icon: Search,
    title: "landing.featureSearchTitle",
    description: "landing.featureSearchDescription",
  },
  {
    icon: MessageSquareText,
    title: "landing.featureChatTitle",
    description: "landing.featureChatDescription",
  },
  {
    icon: ShieldCheck,
    title: "landing.featureSecurityTitle",
    description: "landing.featureSecurityDescription",
  },
] as const;


export function FeaturesSection() {

  return (
    <section
      id="features"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto mb-14 max-w-2xl text-center"
      >
        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
        >
          <TranslatedText k="landing.featuresTitle" />
        </h2>
        <p
          className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg"
        >
          <TranslatedText k="landing.featuresDescription" />
        </p>
      </div>

      <div className="grid divide-y rounded-xl border bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title} className="p-6 sm:border-r sm:last:border-r-0"
          >
            <div className="mb-8 flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
            </div>
            <h3 className="text-base font-semibold"><TranslatedText k={title} /></h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              <TranslatedText k={description} />
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
