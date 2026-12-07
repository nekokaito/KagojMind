"use client";

import { TranslatedText } from "@/components/i18n/translated-text";
import { FileText, Search, MessageSquareText, ShieldCheck } from "lucide-react";

const features = [
  { icon: FileText, title: "landing.featureSummaryTitle", description: "landing.featureSummaryDescription" },
  { icon: Search, title: "landing.featureSearchTitle", description: "landing.featureSearchDescription" },
  { icon: ShieldCheck, title: "landing.featureSecurityTitle", description: "landing.featureSecurityDescription" },
  { icon: MessageSquareText, title: "landing.featureChatTitle", description: "landing.featureChatDescription" },
] as const;

export function FeaturesSection() {
  return (
    <section id="features" aria-label="Features" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 sm:px-10 lg:px-14">
      <div className="paper-feature-strip relative grid rounded-[1.75rem] border bg-card/90 p-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-5 lg:py-6">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title} className="flex items-start gap-4 border-b px-4 py-4 last:border-b-0 sm:even:border-l sm:[&:nth-last-child(2)]:border-b-0 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:py-1">
            <Icon className="mt-1 size-7 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold leading-snug"><TranslatedText k={title} /></h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><TranslatedText k={description} /></p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
