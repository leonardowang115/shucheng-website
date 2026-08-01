# 数程企业官网 MVP

数程信息科技（常州）有限公司中文企业官网。技术栈为 Next.js App Router、严格 TypeScript、Tailwind CSS、Supabase Postgres、Resend、Cloudflare Turnstile 和 Vercel Web Analytics。

## 运行要求

- Node.js 20.19 或更高版本
- npm 11 或兼容版本
- 一个 Supabase 项目
- 一个 Resend 账户及已验证的发件域名
- 一个 Cloudflare Turnstile 站点

## 本地启动

首次安装应使用锁文件进行可重复安装：

```bash
npm ci
```

Windows PowerShell：

```powershell
Copy-Item .env.example .env.local
npm run dev
```

macOS 或 Linux：

```bash
cp .env.example .env.local
npm run dev
```

打开 `http://localhost:3000`。本地开发时若未设置 `TURNSTILE_SECRET_KEY`，服务端允许使用 Turnstile 官方测试站点密钥；生产环境必须设置真实密钥。

## 环境变量

所有变量均应从 `.env.example` 复制，不要提交 `.env.local`、`.env.production` 或任何真实密钥。

| 变量 | 可见范围 | 说明 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 浏览器和服务端 | 网站完整地址。本地为 `http://localhost:3000`，生产为正式 HTTPS 域名 |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | 浏览器 | Cloudflare Turnstile 公开站点密钥 |
| `TURNSTILE_SECRET_KEY` | 仅服务端 | Turnstile 服务端验证密钥 |
| `SUPABASE_URL` | 仅服务端 | Supabase 项目 URL |
| `SUPABASE_ANON_KEY` | 当前未在浏览器使用 | 保留给未来受 RLS 保护的浏览器请求 |
| `SUPABASE_SERVICE_ROLE_KEY` | 仅服务端 | Supabase Service Role Key，用于预约 Repository |
| `RESEND_API_KEY` | 仅服务端 | Resend API Key |
| `RESEND_FROM_EMAIL` | 仅服务端 | 已验证的发件人，如 `数程 <booking@example.com>` |
| `INTERNAL_NOTIFICATION_EMAIL` | 仅服务端 | 新预约内部通知收件人 |

只有名称以 `NEXT_PUBLIC_` 开头的变量可以进入浏览器。不要给 Service Role、Turnstile Secret 或 Resend API Key 添加此前缀。

## Supabase 配置

1. 在 Supabase 创建项目，并记录 Project URL、Anon Key 和 Service Role Key。
2. 打开 Supabase Dashboard 的 **SQL Editor**。
3. 完整执行 [`supabase/migrations/202607270001_create_bookings.sql`](supabase/migrations/202607270001_create_bookings.sql)。
4. 在 **Table Editor** 确认以下表已创建：
   - `bookings`
   - `blocked_slots`
   - `booking_attempts`
5. 在 **Database → Functions** 确认以下函数已创建：
   - `reserve_booking`
   - `allow_booking_attempt`
6. 确认三张表均已开启 Row Level Security，且函数未授权给 `anon` 或 `authenticated`。
7. 将项目 URL 和密钥写入本地或 Vercel 环境变量。

`reserve_booking` 在单个数据库事务中先占用唯一时段再保存预约，避免并发重复预约。客户端生成幂等键，网络重试会返回原预约。`allow_booking_attempt` 使用数据库事务锁执行跨实例频率限制，适用于 Vercel Serverless 环境。

若使用 Supabase CLI，也可以执行：

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

## Resend 邮件配置

1. 在 Resend 添加发件域名。
2. 按 Resend 提示在 DNS 服务商配置 SPF、DKIM 等记录。
3. 等待域名状态变为 Verified。
4. 创建 API Key，写入 `RESEND_API_KEY`。
5. 将该域名下的地址写入 `RESEND_FROM_EMAIL`。
6. 将内部预约通知邮箱写入 `INTERNAL_NOTIFICATION_EMAIL`。
7. 使用 Preview 环境完成一次预约，确认客户收到中英双语确认邮件、内部邮箱收到预约详情。

邮件发送失败不会撤销已经成功占用的预约，失败状态会记录到 `bookings.customer_email_status` 或 `bookings.internal_email_status`。

## Cloudflare Turnstile 配置

1. 在 Cloudflare Dashboard 创建 Turnstile Widget。
2. 将本地域名、Vercel Preview 域名和正式域名加入允许列表。
3. 将 Site Key 写入 `NEXT_PUBLIC_TURNSTILE_SITE_KEY`。
4. 将 Secret Key 写入 `TURNSTILE_SECRET_KEY`。
5. 在 Preview 环境确认：验证失败不会保存预约，验证成功后才能提交。

## 上线前检查

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
npm audit
```

端到端测试使用 Playwright Chromium，覆盖六个公开页面，并在 320px、360px、375px、390px、414px、430px、768px、1024px、1366px、1440px 和 1920px 十一档视口检查导航模式、移动菜单、文字裁切和横向溢出。测试还会验证：

- 主要按钮、内部链接、页内锚点、FAQ 和 15/30 分钟预约入口；
- 两个电话号码、公司地址、20+ 项目经验统一口径、八个精选案例及首页三个项目锚点；
- 页面标题、描述、Canonical、Open Graph 图片和组织结构化数据；
- `/robots.txt`、`/sitemap.xml`、隐私政策及带 `noindex` 的品牌 404 页面。

首次运行前若本机没有浏览器：

```bash
npx playwright install chromium
```

## Vercel 部署

1. 将 Git 仓库导入 Vercel，Framework Preset 选择 Next.js。
2. Build Command 保持 `npm run build`，Install Command 使用 `npm ci`。
3. 在 **Project Settings → Environment Variables** 添加全部环境变量。
4. 至少为 Preview 和 Production 分别设置变量；建议 Preview 使用独立 Supabase 项目或独立测试数据。
5. 首次 Preview 部署后：
   - 访问六个公开页面；
   - 完成一次 15 分钟和一次 30 分钟预约；
   - 验证时段无法重复占用；
   - 确认客户与内部邮件；
   - 检查 Turnstile 域名允许列表；
   - 核对业务电话 `131 8273 0823`、技术与项目电话 `155 5640 5612` 以及公司地址；
   - 访问一个不存在的路径，确认返回品牌 404 页面且搜索引擎不会收录。
6. 配置正式域名，将其写入 Production 的 `NEXT_PUBLIC_SITE_URL`。
7. 在 Cloudflare Turnstile 和 Resend 中确认正式域名配置。
8. 重新部署 Production，并检查 `/robots.txt`、`/sitemap.xml`、隐私政策、Canonical 和 Open Graph 元数据。

Vercel Web Analytics 已在根布局启用。分析事件只包含事件名、解决方案标识和预约时长，不发送称呼、手机号、邮箱或公司名称。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run typecheck` | TypeScript 类型检查 |
| `npm run lint` | ESLint 检查 |
| `npm test` | 运行预约规则与校验测试 |
| `npm run build` | 生产环境构建 |
| `npm run start` | 启动已构建的生产服务器 |
| `npm run test:e2e` | 运行桌面和移动端浏览器验收 |
