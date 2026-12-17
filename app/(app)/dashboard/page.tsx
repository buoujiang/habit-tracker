import type { Metadata } from "next";

import { DashboardView } from "@/components/features/dashboard-view";
import { StatsPanel } from "@/components/features/stats-panel";
import { loadStats } from "@/lib/data/stats";
import { loadWorkspaceOrRedirect } from "@/lib/data/workspace";
import { getTranslator } from "@/lib/i18n/server";
import { parseStatsParams } from "@/lib/stats";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslator();
  return { title: t("nav.dashboard") };
}

type DashboardPageProps = {
  searchParams: Promise<{ tab?: string; offset?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const workspace = await loadWorkspaceOrRedirect();

  const period = parseStatsParams(params, workspace.today);
  const stats = await loadStats(period, workspace.timeZone, workspace.today);

  return (
    <div className="space-y-8">
      <DashboardView categories={workspace.categories} stats={workspace.stats} />
      <StatsPanel period={period} summary={stats} />
    </div>
  );
}
