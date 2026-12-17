<div align="center">

# HabitFlow · 习惯打卡系统

**每天打几次卡，数据自己说话。** 一个可完整运行的打卡应用：邮箱登录、分类管理、每日 N 次打卡、一键完成、浏览器提醒、周 / 月 / 年统计、三语界面，数据落在 Supabase 并由 RLS 做行级隔离。

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.5-000?logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Auth_+_Postgres_+_RLS-3ecf8e?logo=supabase&logoColor=white">
</p>

</div>

---

## 界面一览

| 看板（环形进度 + 分类分组） | 统计（周 / 月 / 年 + 单习惯） |
| --- | --- |
| <img src="docs/screenshots/17-dashboard-overview.png" width="430"> | <img src="docs/screenshots/49-stats-week.png" width="430"> |
| **习惯表单（每日 N 次 + 多时段提醒）** | **分类管理（一键完成 / 排序 / 删除）** |
| <img src="docs/screenshots/11-habit-reminder-daily.png" width="430"> | <img src="docs/screenshots/07-categories-list.png" width="430"> |
| **深色主题** | **英文界面** |
| <img src="docs/screenshots/33-theme-dark.png" width="430"> | <img src="docs/screenshots/31-language-en.png" width="430"> |
| **移动端（底部五项导航）** | **RLS 跨账号隔离验证** |
| <img src="docs/screenshots/41-mobile-dashboard.png" width="180"> | <img src="docs/screenshots/48-rls-two-accounts.png" width="430"> |

> 完整 70+ 张用例截图（登录错误、打卡上限、取消确认、一键完成、非法日期、重名、空状态、三语、深色、移动端、Supabase 控制台、构建与自测输出）见 [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md)。

## 能做什么

### 打卡
- **四种频率**：每日 / 每周 / 每月 / 每年，都能设「一个周期内要打 N 次」（比如每日 3 次喝水、每周 3 次跑步）。
- **同一天多次打卡**：行内显示 `1/3 → 2/3 → 3/3`，打满出现「已达标」；再点会提示「今天 3 次都完成啦」。
- **取消打卡**：二次确认，取消后计数回退并提示「已取消 1 次，今天还剩 1 次」。
- **分类一键完成**：一次补满整个分类，返回「成功 N 条 / 已达标自动跳过 M 条」；重复点击会提示「这个分类今天已经全部达标了」。
- **看板聚合**：环形今日进度、总打卡次数、当前连续、历史最长，空状态有引导。

### 统计
- 独立「统计」页（顶部 / 底部导航：**看板 · 分类 · 统计 · 设置 · 关于**）。
- **整体**或**单个习惯**两种范围，周 / 月 / 年三个维度，本周 ↔ 上周等周期切换。
- 每日热力方格（月视图首日按星期对齐）、各习惯「打卡 / 应打卡」、年视图按 12 个月分布。
- 没有应打卡基数的周期（比如习惯创建之前的月份）完成率显示 `—`，而不是误导性的 0%。

### 习惯与分类
- 分类：马卡龙点缀色 + 图标、习惯数 / 打卡数 / 本周达标进度、排序、删除二次确认（带出真实「N 个习惯与 M 条打卡记录」）。
- 习惯：图标与颜色、频率与次数、编辑回填、删除时告知会连带删除多少条打卡记录。
- 每周 / 每月 / 每年频率支持「按星期几」「按每月几号」「按每年几月几日」，日期不存在（每月 31 号、2 月 29 日）会就地提示但仍允许保存。

### 提醒
- 每日多次可分别设置时刻（第 1/2/3 次提醒时间），其余频率为单次时刻。
- 时刻用双列滚轮面板选择，避免手输非法时间；到点弹出页面内提醒卡片（带「打卡」按钮）并推送浏览器通知；已达标则不再打扰。
- 通知权限状态清晰可见，未授权时给出开启入口。

### 多语言、主题与协作
- 简体中文 / English / 日本語 三语，键名一一对应，缺键自动回退中文；语言写入 `profiles.language`，换设备也跟随账号。
- 主题：浅色 / 深色 / 跟随系统。
- 时区：Asia/Shanghai、Asia/Tokyo 优先 + 全量下拉，切换有二次确认，历史记录不被改写。
- 新手引导 6 步，可在设置页「重看功能演示」。

### 账号与合规
- 邮箱注册 / 登录，注册需勾选用户协议与隐私政策。
- 登录失败区分「该邮箱还没有注册，请先注册后再登录」与「密码不正确，请重新输入」（服务端 `email_registered()` 判定，不暴露账号存在性之外的细节）。
- 关于页含隐私政策、用户协议、意见反馈、版本记录；`/legal/privacy`、`/legal/terms` 为公开页面。

## 技术要点

- **Next.js 16 App Router + React 19 RSC**：页面数据在服务端聚合，客户端零计算、零额外请求；切换统计维度全部是带查询参数的链接（`/stats?tab=month&offset=1&habit=…`），可直接分享。
- **写操作全部走 Server Actions**：打卡、取消、一键完成、分类 / 习惯增删改都由服务端校验（次数上限、日期合法性、重名、归属权），客户端只负责交互与提示。
- **安全边界在数据库**：五张表全部开启 RLS，20 条策略统一按 `user_id = auth.uid()`（`profiles` 用 `id`）；前端只持有 anon / publishable key，即使直接调 REST 并显式传入他人 `user_id` 也拿不到数据。
- **时间与时区**：所有「今天」「本周」「连续天数」都基于用户所选时区计算，自测覆盖 23:59 / 00:00 跨日、跨周、闰年等边界。
- **三语与可访问性**：字典集中管理；确认弹窗、Toast、表单错误均有 `role`/`aria-*`，键盘可完成全流程。

## 数据模型

| 表 | 作用 | 关键约束 |
| --- | --- | --- |
| `profiles` | 用户资料：语言、时区、主题、引导状态 | 主键即 `auth.users.id`，注册触发器自动创建 |
| `categories` | 分类：名称、颜色、图标、排序 | 同用户下名称唯一；含系统默认分类标记 |
| `habits` | 习惯：所属分类、频率、周期次数 | 外键级联；删除分类时带出影响条数 |
| `check_ins` | 打卡记录：日期 + 第几次 | `(user_id, habit_id, check_date, occurrence_no)` 唯一，杜绝重复计数 |
| `habit_reminders` | 提醒规则：时刻 + 重复方式 | 支持每日多次、按星期几、每月几号、每年几月几日 |

初始化脚本：[supabase/schema.sql](supabase/schema.sql)（幂等，可重复执行；含索引、`updated_at` 触发器、注册后建 profile + 默认分类、20 条 RLS 策略）。

## 快速开始

```bash
# 1. 依赖
npm install

# 2. 环境变量：复制 .env.example 为 .env.local 并填入 Supabase 项目信息
#    NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
#    NEXT_PUBLIC_APP_NAME / NEXT_PUBLIC_APP_VERSION（可选）

# 3. 数据库：把 supabase/schema.sql 全文粘到 Supabase SQL Editor 执行

# 4. 运行
npm run dev      # 开发
npm run build && npm run start   # 生产
```

打开 http://localhost:3000 注册即可。未配置 Supabase 时不会白屏，登录页会给出配置提示。

## 部署（Vercel）

1. 推到 GitHub，在 Vercel 导入仓库（Framework 自动识别 Next.js，其余默认）；
2. Settings → Environment Variables 填 4 个 `NEXT_PUBLIC_*`（只填公开变量，**不要**放 `service_role`）；
3. 回到 Supabase → Authentication → URL Configuration，把生产域名加入 Site URL 与 Redirect URLs；
4. Deploy，然后用演示账号登录验证数据链路。

网络受限时也可本地 `npm run start -- -H 0.0.0.0` 录屏演示。

## 质量与验证

| 项 | 命令 / 证据 |
| --- | --- |
| 类型检查 | `npm run typecheck` |
| 代码规范 | `npm run lint` |
| 领域自测 | `npm run test:streak`：36 项边界用例（多次打卡达标、跨月跨年、闰年 2/29、23:59 / 00:00 时区换算、同日重复不计数） |
| 生产构建 | `npm run build`：13 条路由，TypeScript 校验通过 |
| 权限隔离 | 两个真实账号交叉读取验证（[48-rls-two-accounts.png](docs/screenshots/48-rls-two-accounts.png)） |
| 数据库 | schema 执行成功 + 策略明细 + 行数（[45](docs/screenshots/45-schema-rls.png) / [45b](docs/screenshots/45b-rls-policies-1.png) / [45c](docs/screenshots/45c-table-rows.png)） |

## 目录结构

```
app/
  (app)/        登录后的业务页：dashboard / categories / stats / settings / about / habits
  login, register, legal/[doc], auth/callback
actions/        写操作 Server Actions（auth / profile / categories / habits / checkins）
components/     ui 基础组件 + features 业务组件（看板、统计、提醒调度器、引导…）
lib/            领域逻辑（dates / habits / stats）、数据聚合、校验、i18n
locales/        zh / ja / en 三语字典
supabase/       建库脚本
scripts/        自测脚本
docs/           PRD、TSD、踩坑总结、演示脚本、截图清单
```

## 文档

- [docs/PRD.md](docs/PRD.md) —— 需求与决策记录
- [docs/TSD.md](docs/TSD.md) —— 技术设计与数据流
- [docs/PITFALLS.md](docs/PITFALLS.md) —— 踩坑与规避方式
- [docs/DEMO.md](docs/DEMO.md) —— 演示脚本
- [docs/SCREENSHOTS.md](docs/SCREENSHOTS.md) —— 70+ 张用例截图清单

## 已知限制

- 提醒依赖浏览器 Web Notification + 页面定时器，页面关闭或标签页休眠后不保证触发（界面文案已明确告知），未做服务端定时推送 / 短信 / 邮件；
- 看板会读取全部打卡记录来计算「历史最长连续」，单次最多分页 5 万条（个人使用规模足够）；
- 意见反馈为占位实现，联系邮箱集中在 `constants/legal.ts` 的 `CONTACT_EMAIL`。

## 演示账号

| 账号 | 密码 | 数据 |
| --- | --- | --- |
| `shot@habitflow-demo.com` | `Habitflow2026` | 4 个分类、8 个习惯、50+ 条打卡，适合展示统计与连续天数 |
| `shot-empty@habitflow-demo.com` | `Habitflow2026` | 空账号，用于展示空状态与隔离 |

> 两个账号仅用于演示，请勿写入真实个人信息；演示数据可能随截图更新而变化。
