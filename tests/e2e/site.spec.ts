import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "让复杂的业务" },
  { path: "/solutions", heading: "从影响经营的具体环节开始" },
  { path: "/experience", heading: "核心团队项目经验" },
  { path: "/about", heading: "解决问题，而不是增加一套没人愿意用的软件" },
  { path: "/contact", heading: "先用一次沟通，把问题判断清楚" },
  { path: "/privacy", heading: "我们如何使用和保护预约信息" },
] as const;

for (const item of pages) {
  test(`${item.path} renders without horizontal overflow`, async ({ page }) => {
    const response = await page.goto(item.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(item.heading);
    await expect(page.locator("main")).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  });
}

test("all internal links resolve and telephone actions use the business number", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const item of pages) {
    await page.goto(item.path);
    for (const href of await page.locator("a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""))) {
      if (href.startsWith("/")) hrefs.add(href);
    }
  }
  for (const href of hrefs) {
    const [path, fragment] = href.split("#");
    const response = await request.get(path);
    expect(response.status(), href).toBeLessThan(400);
    if (fragment) {
      await page.goto(href);
      await expect(page.locator(`#${fragment}`), href).toHaveCount(1);
    }
  }
  await page.goto("/");
  await expect(page.locator('a[href="tel:13182730823"]:visible').first()).toBeVisible();
  expect(await page.locator('a[href="tel:13182730823"]').count()).toBeGreaterThan(0);
});

test("interactive homepage controls and booking duration choices work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /识别影响范围/ }).click();
  await expect(page.getByText("库存、发货、仓库和运输安排同步重新校验")).toBeVisible();
  await page.getByRole("tab", { name: /运输安排更新/ }).click();
  await expect(page.getByText(/当前：运输安排更新/)).toBeVisible();
  await page.getByText("是否必须更换现有 ERP？").click();
  await expect(page.getByText(/我们会先评估已有系统/)).toBeVisible();
  await page.route("**/api/availability", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ available: true, slots: [] }),
  }));
  await page.goto("/contact");
  await page.getByRole("button", { name: /15 分钟/ }).click();
  await expect(page.getByRole("heading", { name: "选择日期和时间" })).toBeVisible();
  await page.getByRole("button", { name: /返回选择时长/ }).click();
  await page.getByRole("button", { name: /30 分钟/ }).click();
  await expect(page.getByRole("heading", { name: "选择日期和时间" })).toBeVisible();
});

test("booking safely falls back to a direct call when the service is not configured", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /15 分钟/ }).click();
  await expect(page.getByText("在线预约正在配置中，现阶段可直接拨打 131 8273 0823 与数程沟通。", { exact: true })).toBeVisible();
  await expect(page.locator("#booking").getByRole("link", { name: "立即拨打" })).toHaveAttribute("href", "tel:13182730823");
  await expect(page.getByLabel("预约日期")).toHaveCount(0);
  await expect(page.getByText(/503|环境变量|Supabase|技术错误/)).toHaveCount(0);
});

test("homepage hero title keeps its two intentional lines across common widths", async ({ page }) => {
  for (const width of [320, 390, 768, 900, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const titleParts = page.locator(".hero h1 > *");
    await expect(titleParts).toHaveCount(2);
    for (const part of await titleParts.all()) {
      const metrics = await part.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          display: style.display,
          height: element.getBoundingClientRect().height,
          lineHeight: Number.parseFloat(style.lineHeight),
        };
      });
      expect(metrics.display, `${width}px title part display`).toBe("block");
      expect(metrics.height, `${width}px title part wrapped`).toBeLessThanOrEqual(metrics.lineHeight * 1.15);
    }
  }
});

test("mobile navigation opens and exposes every primary destination", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"), "mobile-only navigation check");
  await page.goto("/");
  const menu = page.getByRole("button", { name: "打开菜单" });
  await expect(menu).toBeVisible();
  await menu.click();
  const mobileNav = page.locator("#mobile-nav");
  await expect(mobileNav).toBeVisible();
  for (const label of ["首页", "解决方案", "项目经验", "关于数程", "联系与预约"]) {
    await expect(mobileNav.getByRole("link", { name: label })).toBeVisible();
  }
  await expect(page.locator(".mobile-cta")).toBeVisible();
});

test("all pages fit the four launch viewports with the correct navigation mode", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single cross-viewport audit");
  for (const width of [375, 768, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const item of pages) {
      await page.goto(item.path);
      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.scrollWidth, `${item.path} at ${width}px`).toBeLessThanOrEqual(dimensions.clientWidth);
    }
    if (width <= 768) {
      await expect(page.getByRole("button", { name: "打开菜单" })).toBeVisible();
      await expect(page.locator(".desktop-nav")).toBeHidden();
    } else {
      await expect(page.locator(".desktop-nav")).toBeVisible();
      await expect(page.getByRole("button", { name: "打开菜单" })).toBeHidden();
    }
  }
});

test("published phone numbers and registered address are exact", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator('a[href="tel:13182730823"]').first()).toContainText("131 8273 0823");
  await expect(page.locator('a[href="tel:15556405612"]').first()).toContainText("155 5640 5612");
  await expect(page.getByText("江苏省常州市新北区三井街道东经120路198号北航天街4幢3111室", { exact: true }).first()).toBeVisible();
});

test("every public Trina Solar statement uses the core-team participation wording", async ({ page }) => {
  for (const path of ["/", "/experience"]) {
    await page.goto(path);
    const statements = await page.getByText(/天合光能/).allTextContents();
    expect(statements.length, path).toBeGreaterThan(0);
    for (const statement of statements) {
      expect(statement, `${path}: ${statement}`).toContain("核心团队曾参与");
    }
  }
});

test("every public page exposes complete SEO metadata", async ({ page }) => {
  for (const item of pages) {
    await page.goto(item.path);
    await expect(page).toHaveTitle(/数程/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\//);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /数程/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", /^https?:\/\//);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\//);
  }
});

test("SEO support endpoints and organization structured data are available", async ({ page, request }) => {
  await page.goto("/");
  const organization = await page.locator('script[type="application/ld+json"]').textContent();
  expect(organization).toContain('"@type":"Organization"');
  expect(organization).toContain("数程信息科技（常州）有限公司");
  for (const path of ["/robots.txt", "/sitemap.xml", "/opengraph-image"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});

test("privacy policy contains the required data-handling disclosures", async ({ page }) => {
  await page.goto("/privacy");
  for (const text of ["收集的信息", "使用目的", "保存期限", "Supabase", "Resend", "Cloudflare Turnstile", "查询、更正或删除", "131 8273 0823"]) {
    await expect(page.locator("main").getByText(text, { exact: false }).first()).toBeVisible();
  }
});

test("unknown routes return a branded 404 with recovery actions", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "页面未找到" })).toBeVisible();
  await expect(page.getByRole("link", { name: "返回首页" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "联系数程" })).toHaveAttribute("href", "/contact");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
