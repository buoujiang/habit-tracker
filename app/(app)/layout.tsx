import { redirect } from "next/navigation";

import { AppShell } from "@/components/features/app-shell";
import { getCurrentUser } from "@/lib/supabase/server";

/**
 * 业务页布局：服务端再兜一次未登录拦截。
 * proxy 已经拦过一次，这里是第二道防线（例如 proxy 配置缺失或异常时）。
 */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return <AppShell email={user.email ?? ""}>{children}</AppShell>;
}
