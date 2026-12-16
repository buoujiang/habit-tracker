/**
 * 关于 / 隐私政策 / 用户协议 / 版本记录的结构化配置。
 * 面向用户的长文案统一放在 locales/*.json 的 legal 段，这里只维护「顺序 + 键名 + 常量」，
 * 组件里不允许硬编码大段文字。
 */

/** 意见反馈与隐私政策里的联系邮箱（占位实现，替换成真实邮箱只改这里） */
export const CONTACT_EMAIL = "xxxx@outlook.com";

export type LegalSection = {
  titleKey: string;
  bodyKey: string;
};

/** 「关于本应用」板块：背景 + 技术栈 */
export const ABOUT_SECTIONS: LegalSection[] = [
  { titleKey: "legal.about.backgroundTitle", bodyKey: "legal.about.background" },
  { titleKey: "legal.about.techStackTitle", bodyKey: "legal.about.techStack" },
];

/** 技术栈明细（用于关于页的标签展示） */
export const TECH_STACK_ITEMS = [
  "Next.js (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "Supabase (Auth + Postgres + RLS)",
  "Web Notification API",
] as const;

export const PRIVACY_SECTIONS: LegalSection[] = [
  { titleKey: "legal.privacy.collectTitle", bodyKey: "legal.privacy.collectBody" },
  { titleKey: "legal.privacy.purposeTitle", bodyKey: "legal.privacy.purposeBody" },
  { titleKey: "legal.privacy.storageTitle", bodyKey: "legal.privacy.storageBody" },
  { titleKey: "legal.privacy.isolationTitle", bodyKey: "legal.privacy.isolationBody" },
  { titleKey: "legal.privacy.rightsTitle", bodyKey: "legal.privacy.rightsBody" },
  { titleKey: "legal.privacy.contactTitle", bodyKey: "legal.privacy.contactBody" },
];

export const TERMS_SECTIONS: LegalSection[] = [
  { titleKey: "legal.terms.usageTitle", bodyKey: "legal.terms.usageBody" },
  { titleKey: "legal.terms.disclaimerTitle", bodyKey: "legal.terms.disclaimerBody" },
  { titleKey: "legal.terms.changesTitle", bodyKey: "legal.terms.changesBody" },
  { titleKey: "legal.terms.contactTitle", bodyKey: "legal.terms.contactBody" },
];

export type ChangelogEntry = {
  version: string;
  date: string;
  titleKey: string;
  bodyKey: string;
};

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "v1.0.0",
    date: "2026-12-16",
    titleKey: "legal.changelog.v100Title",
    bodyKey: "legal.changelog.v100Body",
  },
];

/** 需要联系邮箱的板块：统一用同一个常量，避免文案里出现多个不一致的邮箱 */
export const CONTACT_BODY_KEYS = ["legal.privacy.contactBody", "legal.terms.contactBody"] as const;
