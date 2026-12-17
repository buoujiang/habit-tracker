# 截图清单

> 建议分辨率 1440×900（桌面）与 390×844（移动）各截一组；命名规则 `编号-页面-状态.png`，统一放在 `docs/screenshots/`。

## 一、认证

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 01 | `01-login.png` | 登录页，含左侧卖点与右侧表单 |
| 02 | `02-register-validation.png` | 注册页三条内联校验同时报错（邮箱格式 / 密码长度 / 两次不一致） |
| 03 | `03-register-agreement.png` | 未勾选协议时的提示 |
| 04 | `04-check-email.png` | 开启邮箱确认后的「请查收激活邮件」页 + 重发按钮 |
| 05 | `05-config-missing.png` | 未配置 Supabase 时的顶部配置提示（说明需要哪些变量） |

## 二、分类

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 06 | `06-categories-empty.png` | 空状态：插画/图标 + 引导文案 + 「新增分类」按钮 |
| 07 | `07-categories-list.png` | 分类卡片列表：马卡龙点缀色、图标、习惯数、打卡数、排序按钮 |
| 08 | `08-category-form.png` | 新增/编辑分类表单（名称 + 8 个色板 + 图标选择） |
| 09 | `09-category-delete-confirm.png` | 删除二次确认，文案带出「N 个习惯与 M 条打卡记录」的真实条数 |

## 三、习惯

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 10 | `10-habit-form-daily.png` | 每日 3 次的习惯表单，提示文案「一天可以打 3 次卡」 |
| 11 | `11-habit-reminder-daily.png` | 每日 3 次开启提醒：提醒次数 3 + 三个时刻（第 1/2/3 次提醒时间） |
| 11b | `11b-reminder-single-time.png` | 提醒次数为 1 时，标签简化为「提醒时间」 |
| 11c | `11c-reminder-time-picker.png` | 时刻选择面板：时 / 分双列、马卡龙渐变选中态，点击外部或「完成」关闭 |
| 12 | `12-habit-reminder-weekly.png` | 每周 3 次 + 按星期几多选，时刻标签为「提醒时间」 |
| 13 | `—` | 时刻改为面板选择后无法再手输 25:99 这类非法格式，该项截图已废弃 |
| 14 | `14-reminder-invalid-date.png` | 「每月 31 号」「2 月 29 日」的非法日期提示（允许保存） |
| 15 | `15-habit-name-duplicate.png` | 同分类重名时的提示弹窗 |

## 四、看板与打卡

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 16 | `16-dashboard-empty.png` | 无习惯空状态：图标 + 引导文案 + 「去创建习惯」 |
| 17 | `17-dashboard-overview.png` | 环形进度 + 总打卡次数 / 当前连续 / 历史最长 |
| 18 | `18-dashboard-partial.png` | 每日 3 次只打 2 次（2/3，未达标） |
| 19 | `19-dashboard-completed.png` | 已达标标记 + 周期进度（本周 1/3） |
| 20 | `20-checkin-limit.png` | 达到上限提示「今天 3 次都完成啦」 |
| 21 | `21-cancel-confirm.png` | 取消打卡二次确认 |
| 22 | `22-cancel-success.png` | 取消成功提示「已取消 1 次，今天还剩 1 次」 |
| 23 | `23-complete-all-success.png` | 一键完成成功：「成功一键打卡 N 条记录」 |
| 24 | `24-complete-all-nothing.png` | 重复点击一键完成：「这个分类今天已经全部达标了」 |
| 25 | `25-complete-all-partial.png` | 部分失败：「成功 N / 跳过 M / 失败 K」+ 重试入口 |

## 五、提醒

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 26 | `26-notification-prompt.png` | 未授权时的页面内提示与「开启通知权限」按钮 |
| 27 | `27-browser-notification.png` | 到点后的浏览器系统通知 + 页面内 Toast（带「打卡」按钮） |
| 28 | `28-reminder-skip-when-done.png` | 已达标时同一条规则不再弹窗（对比截图或说明文字） |

## 六、设置与引导

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 29 | `29-settings-timezone.png` | 时区下拉（Asia/Shanghai、Asia/Tokyo 优先）+ 当前生效时区 + 风险提示 |
| 30 | `30-timezone-confirm.png` | 切换时区的二次确认弹窗（说明不影响历史） |
| 31 | `31-language-en.png` | 英文界面（设置页） |
| 32 | `32-language-ja.png` | 日语界面（看板） |
| 33 | `33-theme-dark.png` | 深色模式看板 |
| 34 | `34-tour-step1.png` | 新手引导第 1 步（高亮「分类」导航 + 气泡卡片） |
| 35 | `35-tour-step6.png` | 引导第 6 步（设置/帮助，说明多语言与时区） |
| 36 | `36-tour-replay.png` | 设置页「重看功能演示」入口 |

## 七、关于与协议

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 38 | `38-legal-privacy.png` | 隐私政策（收集哪些数据 + 数据用途），也是关于页的默认 tab |
| 39 | `39-legal-terms.png` | 用户协议（使用规范 + 免责说明 + 协议变更） |
| 40 | `40a-about-feedback.png` | 意见反馈（联系邮箱） |
| 40 | `40b-about-changelog.png` | 版本更新记录（v1.0.0 标题 + 日期） |

## 八、移动端（390×844）

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 41 | `41-mobile-dashboard.png` | 看板单列布局 + 底部导航 |
| 42 | `42-mobile-categories.png` | 分类单列卡片 |
| 43 | `43-mobile-tour.png` | 引导气泡在移动端的定位 |
| 44 | `44-mobile-settings.png` | 设置页单列 |

## 九、统计页（周 / 月 / 年）

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 49 | `49-stats-week.png` | 统计页（导航第 3 项）：周期总打卡 / 已打卡习惯 / 完成率 + 本周每日热力方格 + 各习惯打卡次数 |
| 50 | `50-stats-month.png` | 月统计：当月每日热力方格（首日按星期对齐）+ 各习惯本月次数 |
| 51 | `51-stats-year.png` | 年统计：1–12 月月度打卡数与完成率（不渲染全年日历） |
| 52 | `52-stats-empty.png` | 空周期：指标为 0，展示「该周期暂无打卡记录，快去完成习惯打卡吧」 |
| 53 | `53-mobile-stats.png` | 移动端统计页与 5 项底部导航，无横向溢出 |
| 54 | `54-stats-habit-week.png` | 单习惯统计（选中「服药」）：统计范围 chips + 周期总打卡 / 打卡天数 / 完成率 |
| 55 | `55-stats-habit-year.png` | 单习惯年统计：切换年后仍保持所选习惯，月度分布同步 |

## 十、工程与验证（可选，答辩加分）

| 编号 | 文件名 | 内容要点 |
| --- | --- | --- |
| 45 | `45-schema-rls.png` | Supabase SQL Editor 执行 schema.sql 结果 + RLS 策略数量 |
| 46 | `46-selftest.png` | `npm run test:streak` 36 项全部通过 |
| 47 | `47-build.png` | `npm run build` 路由表输出 |
| 48 | `48-rls-two-accounts.png` | 两个账号交叉验证：A 登录时查不到 B 的数据 |
