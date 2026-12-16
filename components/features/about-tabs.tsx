"use client";

import { useState } from "react";

import { LegalDocument } from "@/components/features/legal-document";
import { Card } from "@/components/ui/card";
import {
  ABOUT_SECTIONS,
  CHANGELOG_ENTRIES,
  CONTACT_EMAIL,
  PRIVACY_SECTIONS,
  TECH_STACK_ITEMS,
  TERMS_SECTIONS,
  type LegalSection,
} from "@/constants/legal";
import { cn } from "@/lib/cn";
import { APP_NAME, APP_VERSION } from "@/lib/env";
import { useI18n } from "@/lib/i18n/provider";

const TABS = ["about", "privacy", "terms", "feedback", "changelog"] as const;
type Tab = (typeof TABS)[number];

/**
 * 关于页：关于本应用 / 隐私政策 / 用户协议 / 意见反馈 / 版本记录。
 * 所有长文案来自 locales/legal 段与 constants/legal.ts，组件内不硬编码大段文字。
 */
export function AboutTabs() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>("about");

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
          {t("nav.about")}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{t("about.title")}</h1>
      </div>

      <div
        role="tablist"
        aria-label={t("about.title")}
        className="flex gap-1 overflow-x-auto rounded-md border border-line bg-surface/70 p-1"
      >
        {TABS.map((item) => {
          const active = tab === item;
          return (
            <button
              key={item}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setTab(item)}
              className={cn(
                "shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50",
                active ? "bg-brand-soft text-brand-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              {t(`about.tabs.${item}`)}
            </button>
          );
        })}
      </div>

      <Card className="p-5">
        {tab === "about" ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-ink-soft">{t("legal.about.intro")}</p>

            <dl className="grid gap-2 rounded-md border border-line bg-surface-muted/60 p-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-ink-muted">{t("about.appName")}</dt>
                <dd className="font-medium text-ink">{APP_NAME}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">{t("about.version")}</dt>
                <dd className="font-medium text-ink">{APP_VERSION}</dd>
              </div>
            </dl>

            <SectionList sections={ABOUT_SECTIONS} />

            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-ink">{t("about.techStack")}</h3>
              <div className="flex flex-wrap gap-1.5">
                {TECH_STACK_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-line bg-surface-muted px-2 py-1 text-xs text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {tab === "privacy" ? (
          <LegalDocument
            introKey="legal.privacy.intro"
            updatedKey="legal.privacy.updated"
            sections={PRIVACY_SECTIONS}
          />
        ) : null}

        {tab === "terms" ? (
          <LegalDocument
            introKey="legal.terms.intro"
            updatedKey="legal.terms.updated"
            sections={TERMS_SECTIONS}
          />
        ) : null}

        {tab === "feedback" ? (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">{t("about.feedbackTitle")}</h2>
            <p className="text-sm leading-relaxed text-ink-soft">{t("about.feedbackBody")}</p>
            <p className="text-sm text-ink-soft">
              {t("about.contact")}:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="rounded-md border border-info/30 bg-info/10 p-3 text-xs leading-relaxed text-ink-soft">
              {t("legal.privacy.contactBody", { email: CONTACT_EMAIL })}
            </p>
          </div>
        ) : null}

        {tab === "changelog" ? (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">{t("about.changelogTitle")}</h2>
            <ol className="space-y-3">
              {CHANGELOG_ENTRIES.map((entry) => (
                <li key={entry.version} className="border-l-2 border-brand/40 pl-3">
                  <p className="text-sm font-medium text-ink">
                    {t(entry.titleKey)}
                    <span className="ml-2 text-xs font-normal text-ink-muted">{entry.date}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t(entry.bodyKey)}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </Card>
    </div>
  );
}

function SectionList({ sections }: { sections: LegalSection[] }) {
  const { t } = useI18n();
  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <section key={section.titleKey} className="space-y-1">
          <h3 className="text-sm font-semibold text-ink">{t(section.titleKey)}</h3>
          <p className="text-sm leading-relaxed text-ink-soft">{t(section.bodyKey)}</p>
        </section>
      ))}
    </div>
  );
}
