import { todayInTimeZone, type DateString } from "@/lib/dates";
import { requireSession } from "@/lib/session-server";
import {
  buildStats,
  type StatsCheckInInput,
  type StatsHabitInput,
  type StatsPeriod,
  type StatsSummary,
} from "@/lib/stats";
import type { FrequencyType, HabitRow } from "@/types/database";

/**
 * 统计模块的服务端取数层。
 * 只查询「当前登录用户 + 指定日期区间」的数据，全部走 RLS 管控的会话客户端（绝不使用 service_role），
 * 聚合在服务端完成，不把整表 check_ins 丢给浏览器。
 */

const PAGE_SIZE = 1000;
const MAX_PAGES = 50;

type StatsSupabaseClient = Awaited<ReturnType<typeof requireSession>>["supabase"];

/** 按日期区间拉取打卡记录（只取聚合需要的两列），超过 PostgREST 单页上限时自动翻页 */
async function fetchCheckInsInRange(
  supabase: StatsSupabaseClient,
  userId: string,
  start: DateString,
  end: DateString,
): Promise<StatsCheckInInput[]> {
  const rows: StatsCheckInInput[] = [];

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const from = page * PAGE_SIZE;
    const { data, error } = await supabase
      .from("check_ins")
      .select("habit_id, check_date")
      .eq("user_id", userId)
      .gte("check_date", start)
      .lte("check_date", end)
      // 稳定排序，避免翻页时重复或漏行
      .order("check_date", { ascending: true })
      .order("id", { ascending: true })
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;

    const chunk = data ?? [];
    for (const row of chunk) rows.push({ habitId: row.habit_id, checkDate: row.check_date });
    if (chunk.length < PAGE_SIZE) break;
  }

  return rows;
}

/** 取统计需要的习惯字段（名称、频率目标、创建日期） */
async function fetchStatHabits(
  supabase: StatsSupabaseClient,
  userId: string,
  timeZone: string,
): Promise<StatsHabitInput[]> {
  const { data, error } = await supabase
    .from("habits")
    .select("id, name, frequency_type, frequency_target, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  if (error) throw error;

  const rows = (data ?? []) as Pick<
    HabitRow,
    "id" | "name" | "frequency_type" | "frequency_target" | "created_at"
  >[];

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    frequencyType: row.frequency_type as FrequencyType,
    frequencyTarget: row.frequency_target,
    createdDate: todayInTimeZone(timeZone, new Date(row.created_at)),
  }));
}

/** 汇总某个周期（周 / 月 / 年）的统计结果 */
export async function loadStats(
  period: StatsPeriod,
  timeZone: string,
  today: DateString,
): Promise<StatsSummary> {
  const { supabase, userId } = await requireSession();

  const [habits, checkIns] = await Promise.all([
    fetchStatHabits(supabase, userId, timeZone),
    fetchCheckInsInRange(supabase, userId, period.start, period.end),
  ]);

  return buildStats({ period, today, habits, checkIns });
}
