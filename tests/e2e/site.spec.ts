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
  await page.goto("/contact");
  await page.getByRole("button", { name: /15 分钟/ }).click();
  await expect(page.getByRole("heading", { name: "选择日期和时间" })).toBeVisible();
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
