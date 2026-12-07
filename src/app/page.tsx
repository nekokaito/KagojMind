"use client";

import {
  LandingNavbar,
  LandingHero,
  ProductPreview,
  FeaturesSection,
  WorkflowSection,
  LandingCTA,
  LandingFooter,
} from "@/components/landing";
import { LandingReadingNook } from "@/components/landing/landing-reading-nook";
import { TranslatedText } from "@/components/i18n/translated-text";
import { RagVisualization } from "@/components/landing/rag-visualization";
import { useLandingAuth } from "@/hooks/use-landing-auth";

export default function HomePage() {
  const { user, authLoading, signingOut, signOut } = useLandingAuth();

  return (
    <main className="cozy-landing min-h-screen overflow-hidden bg-background text-foreground">
      <LandingNavbar
        user={user}
        authLoading={authLoading}
        signingOut={signingOut}
        onSignOut={signOut}
      />

      <LandingHero user={user} authLoading={authLoading}>
        <LandingReadingNook />
      </LandingHero>

      <FeaturesSection />
      <section id="product-demo" className="mx-auto grid max-w-[1320px] scroll-mt-24 items-center gap-10 px-6 py-12 sm:px-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <ProductPreview />
        <div>
          <h2 className="paper-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <TranslatedText k="landing.featureChatTitle" />
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
            <TranslatedText k="landing.featureChatDescription" />
          </p>
        </div>
      </section>
      <WorkflowSection />
      <RagVisualization />
      <LandingCTA />
      <LandingFooter />
    </main>
  );
}
