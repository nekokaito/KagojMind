import { TranslatedText } from "@/components/i18n/translated-text";
import { redirect } from "next/navigation";
import { createClient, getCurrentUser } from "@/lib/supabase/server";
import { DocumentUpload } from "@/components/documents/document-upload";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { RecentDocuments } from "@/components/dashboard/recent-documents";
import Link from "next/link";
import { CozyReadingRoom } from "@/components/brand/cozy-reading-room";
import { ArrowRight, Folder, Search, MessageSquare } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await getCurrentUser();

  if (authError || !user) {
    redirect("/login");
  }

  const [documentsResult, indexedResult, queriesResult] = await Promise.all([
    supabase
      .from("documents")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),

    supabase
      .from("documents")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "ready"),

    supabase
      .from("messages")
      .select("id, conversations!inner(user_id)", {
        count: "exact",
        head: true,
      })
      .eq("role", "user")
      .eq("conversations.user_id", user.id),
  ]);

  const queryErrors = [
    documentsResult.error,
    indexedResult.error,
    queriesResult.error,
  ].filter(Boolean);

  if (queryErrors.length > 0) {
    console.error("Dashboard statistics query failed:", queryErrors);
  }

  const documentsCount = documentsResult.count;
  const indexedCount = indexedResult.count;
  const queriesCount = queriesResult.count;

  return (
    <>
      <DashboardHeader />

      <main className="p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6">
            <section className="grid items-center gap-5 overflow-hidden rounded-2xl border bg-card p-5 sm:p-7 md:grid-cols-[1fr_0.85fr]">
              <div>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                  <TranslatedText k="dashboard.heroTitle" />
                </h1>

                <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
                  <TranslatedText k="dashboard.heroDescription" />
                </p>
                <div className="mt-5"><DocumentUpload /></div>
              </div>
              <CozyReadingRoom />
            </section>

            <nav aria-label="Workspace shortcuts" className="grid gap-3 sm:grid-cols-3">
              <Link href="/assistant" className="flex items-center gap-3 rounded-xl border bg-card px-4 py-4 text-sm font-medium transition-colors hover:bg-accent"><MessageSquare className="size-5 text-primary" /><TranslatedText k="nav.assistant" /><ArrowRight className="ml-auto size-4 text-muted-foreground" /></Link>
              <Link href="/collections" className="flex items-center gap-3 rounded-xl border bg-card px-4 py-4 text-sm font-medium transition-colors hover:bg-accent"><Folder className="size-5 text-primary" /><TranslatedText k="nav.collections" /><ArrowRight className="ml-auto size-4 text-muted-foreground" /></Link>
              <Link href="/search" className="flex items-center gap-3 rounded-xl border bg-card px-4 py-4 text-sm font-medium transition-colors hover:bg-accent"><Search className="size-5 text-primary" /><TranslatedText k="nav.search" /><ArrowRight className="ml-auto size-4 text-muted-foreground" /></Link>
            </nav>

            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
            <section className="min-w-0 xl:col-start-1 xl:row-start-1">
              <RecentDocuments />
            </section>
            <section
              className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1 xl:col-start-2 xl:row-start-1"
              aria-label="Workspace statistics"
            >
              <StatCard
                titleKey="dashboard.totalDocuments"
                value={documentsCount === null ? "—" : String(documentsCount)}
                descriptionKey={
                  documentsResult.error
                    ? "dashboard.loadCountError"
                    : "dashboard.totalUploaded"
                }
                icon="documents"
              />

              <StatCard
                titleKey="dashboard.indexed"
                value={indexedCount === null ? "—" : String(indexedCount)}
                descriptionKey={
                  indexedResult.error
                    ? "dashboard.loadCountError"
                    : "dashboard.readyForSearch"
                }
                icon="indexed"
              />

              <StatCard
                titleKey="dashboard.aiQueries"
                value={queriesCount === null ? "—" : String(queriesCount)}
                descriptionKey={
                  queriesResult.error
                    ? "dashboard.loadCountError"
                    : "dashboard.questionsAsked"
                }
                icon="queries"
              />
            </section>

            </div>
          </div>
        </div>
      </main>
    </>
  );
}
