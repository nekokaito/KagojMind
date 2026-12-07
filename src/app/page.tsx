"use client";

import {
  LandingNavbar,
  LandingHero,
  ProductPreview,
  ValueStrip,
  FeaturesSection,
  WorkflowSection,
  LandingCTA,
  LandingFooter,
} from "@/components/landing";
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
        <ProductPreview />
      </LandingHero>

      <ValueStrip />
      <FeaturesSection />
      <WorkflowSection />
      <RagVisualization />
      <LandingCTA />
      <LandingFooter />
    </main>
  );
}
