# 数程企业官网 MVP

数程信息科技（常州）有限公司中文企业官网，使用 Next.js App Router、TypeScript、Tailwind CSS、Supabase、Resend 与 Cloudflare Turnstile。

## 本地启动

要求 Node.js 20.9 或更高版本。

```bash
npm install
copy .env.example .env.local
npm run dev
```

打开 `http://localhost:3000`。非生产环境未设置 Turnstile 密钥时，服务端允许测试用验证；生产环境必须设置真实密钥。

## 环境变量

复制 `.env.example` 并填写全部部署所需变量。`SUPABASE_SERVICE_ROLE_KEY`、`TURNSTILE_SECRET_KEY` 和 `RESEND_API_KEY` 只允许存在于服务端环境，变量名不得添加 `NEXT_PUBLIC_` 前缀。

## 数据库

1. 创建 Supabase 项目。
2. 使用 Supabase CLI 连接项目，或在 SQL Editor 执行 `supabase/migrations/202607270001_create_bookings.sql`。
3. 确认 `bookings`、`blocked_slots` 和 `reserve_booking` 已创建。
4. 将项目 URL 与密钥填入部署环境变量。

迁移中的 `reserve_booking` 函数在单个数据库事务中先占用唯一时段再写入预约，可防止并发重复占用。客户端每次预约生成幂等键，网络重试会返回原预约。

## 邮件与 Turnstile

- 在 Resend 验证发件域名，并设置 `RESEND_FROM_EMAIL`。
- `INTERNAL_NOTIFICATION_EMAIL` 设置为内部通知邮箱。
- 在 Cloudflare Turnstile 创建站点，将公开站点密钥与服务端密钥分别写入对应变量。
- 客户邮件失败或内部邮件失败不会撤销已确认预约，状态会记录在数据库中。

## 验证

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Vercel 部署

1. 将仓库导入 Vercel。
2. 为 Preview 与 Production 分别配置环境变量；Preview 可使用独立 Supabase 项目。
3. 构建命令使用 `npm run build`，输出由 Next.js 自动识别。
4. 首次部署后，将实际域名写入 `NEXT_PUBLIC_SITE_URL` 并重新部署。

Vercel Web Analytics 已在根布局启用。统计事件仅包含事件名、解决方案标识和预约时长，不发送姓名、手机号、邮箱或公司名称。
