import type { Metadata } from "next";

import { Card } from "@/components/ui/card";
import { getTranslator } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslator();
  return { title: t("nav.dashboard") };
}

export default async function DashboardPage() {
  const t = await getTranslator();
  const user = await getCurrentUser();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
          {t("nav.dashboard")}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
          {t("dashboard.welcome", { email: user?.email ?? "" })}
        </h1>
      </div>

      <Card className="p-6">
        <p className="text-base font-semibold text-ink">{t("dashboard.placeholderTitle")}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t("dashboard.placeholderBody")}</p>
      </Card>
    </div>
  );
}
