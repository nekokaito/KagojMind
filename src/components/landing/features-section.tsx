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
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-8 sm:px-8"
    >
      <div className="mb-6 max-w-2xl"
      >
        <h2
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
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
          <article key={title} className="p-5 sm:border-r sm:even:border-r-0 lg:even:border-r lg:last:border-r-0"
          >
            <div className="mb-4 flex items-center">
              <div className="flex size-9 items-center justify-center text-primary">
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
