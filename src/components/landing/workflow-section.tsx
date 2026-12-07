"use client";

import { TranslatedText } from "@/components/i18n/translated-text";

import Link from "next/link";
import { ArrowRight, UploadCloud, BrainCircuit, MessageSquareText } from "lucide-react";


const steps = [
  {
    icon: UploadCloud,
    title: "landing.stepOneTitle",
    description: "landing.stepOneDescription",
    number: "01",
  },
  {
    icon: BrainCircuit,
    title: "landing.stepTwoTitle",
    description: "landing.stepTwoDescription",
    number: "02",
  },
  {
    icon: MessageSquareText,
    title: "landing.stepThreeTitle",
    description: "landing.stepThreeDescription",
    number: "03",
  },
] as const;

export function WorkflowSection() {

  return (
    <section id="how-it-works" className="border-y border-border/70 bg-muted/20">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              <TranslatedText k="landing.workflowTitle" />
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              <TranslatedText k="landing.workflowDescription" />
            </p>
            <Link
              href="/assistant"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <TranslatedText k="landing.exploreAssistant" />
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-4">
            {steps.map(({ icon: Icon, title, description, number }) => (
              <div key={number} className="flex gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    <TranslatedText k="landing.step" /> {number}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold"><TranslatedText k={title} /></h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    <TranslatedText k={description} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
