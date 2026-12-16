"use server";

import { isSupabaseConfigured } from "@/lib/env";
import { logError } from "@/lib/errors";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { createClient } from "@/lib/supabase/server";

export type SimpleResult = { ok: boolean };

/**
 * 把界面语言写入 profiles.language。
 * 失败不抛错：语言已写入 Cookie / localStorage，本地立即生效；
 * 数据库同步只是为了跨设备一致，不应打扰用户。
 */
export async function persistLanguage(locale: Locale): Promise<SimpleResult> {
  if (!isLocale(locale) || !isSupabaseConfigured) return { ok: false };

  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return { ok: false };

    const { error } = await supabase
      .from("profiles")
      .update({ language: locale })
      .eq("id", data.user.id);

    if (error) {
      logError("persistLanguage", error);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    logError("persistLanguage", error);
    return { ok: false };
  }
}
