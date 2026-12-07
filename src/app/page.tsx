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
import { CozyReadingRoom } from "@/components/brand/cozy-reading-room";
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
        <CozyReadingRoom />
      </LandingHero>

      <FeaturesSection />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductPreview />
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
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
