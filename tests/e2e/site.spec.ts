import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "订单不漏，库存可查" },
  { path: "/solutions", heading: "从影响经营的具体环节开始" },
  { path: "/experience", heading: "来自真实企业项目的一线经验" },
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
  if (page.viewportSize()!.width <= 600) {
    await expect(page.locator(".home-business-demo")).toBeHidden();
  } else {
    await page.getByRole("tab", { name: /运输安排更新/ }).click();
    await expect(page.getByText(/当前：运输安排更新/)).toBeVisible();
  }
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

test("homepage hero leads with business outcomes and project experience evidence", async ({ page }, testInfo) => {
  await page.goto("/");
  const hero = page.locator(".hero");
  const copy = hero.locator(".hero-copy");
  const card = page.locator(".featured-case");

  await expect(copy.getByText("不要再只靠 Excel、邮件和微信群管理业务", { exact: true })).toBeVisible();
  const isMobile = testInfo.project.name.startsWith("mobile");
  await expect(copy.getByRole("heading", {
    level: 1,
    name: isMobile
      ? "订单不漏，库存可查 发货进度和经营情况随时有数"
      : "订单不漏，库存可查， 发货和经营情况随时有数",
  })).toBeVisible();
  if (isMobile) {
    await expect(copy.getByText(/把分散在表格和群消息里的订单、库存、发货与经营数据接起来/)).toBeVisible();
    await expect(copy.locator(".hero-advantages")).toBeHidden();
    await expect(copy.locator(".hero-mobile-prototype")).toContainText("10天内先看可交互原型");
  } else {
    await expect(copy.getByText(/数程帮助企业把分散的订单、库存、发货、运输和经营数据连接起来/)).toBeVisible();
    await expect(copy.getByText(/不会提系统需求也没关系，我们先提供可交互原型/)).toBeVisible();
    await expect(copy.locator(".hero-advantages article")).toHaveCount(3);
    for (const advantage of ["按实际业务定制", "10天内看到原型", "确认方向再开发"]) {
      await expect(copy.getByRole("heading", { name: advantage })).toBeVisible();
    }
    await expect(copy.getByText(
      "核心需求和基础资料明确后，提供可点击、可体验的交互原型。",
      { exact: true },
    )).toBeVisible();
  }
  await expect(copy.getByText(/约4周/)).toHaveCount(0);
  await expect(copy.getByRole("link", { name: "直接电话沟通" })).toHaveAttribute("href", "tel:13182730823");
  await expect(copy.getByRole("link", { name: "预约通话" })).toHaveAttribute("href", "/contact#booking");

  if (isMobile) {
    await expect(card).toBeHidden();
    await expect(page.locator(".mobile-experience-section .mobile-hero-trust")).toBeVisible();
    return;
  }
  await expect(card.getByText("核心团队真实项目经验", { exact: true })).toBeVisible();
  await expect(card.getByText("20+", { exact: true })).toBeVisible();
  await expect(card.getByText("企业级项目", { exact: true })).toBeVisible();
  await expect(card.getByText("核心团队累计参与的企业级项目", { exact: true })).toBeVisible();
  await expect(card.getByText("核心团队累计参与20+个企业级项目", { exact: true })).toHaveClass(/sr-only/);
  await expect(card.locator(".featured-project-link")).toHaveCount(3);
  for (const project of [
    ["园区物流与内部运输调度", "/experience#medical-campus-logistics"],
    ["全球供应链运输与费用协同", "/experience#global-supply-chain"],
    ["称重异常与智能出入场", "/experience#weighing-yard-management"],
  ]) {
    await expect(card.getByRole("link", { name: new RegExp(project[0]) })).toHaveAttribute("href", project[1]);
  }
  await expect(card.getByRole("link", { name: "查看全部项目经验" })).toHaveAttribute("href", "/experience");
  await expect(card.getByRole("link", { name: "查看全部项目经验" })).toHaveCount(1);
  await expect(card.getByText("核心团队成员过往参与项目，客户信息因保密要求采用行业化描述。", { exact: true })).toBeVisible();
  await expect(card.locator("button, .featured-case-index, .featured-case-preview")).toHaveCount(0);
  await expect(card.getByText("8个真实企业项目", { exact: true })).toHaveCount(0);
  await expect(card.locator("img, .case-media")).toHaveCount(0);
});

test("experience page presents the complete anonymous project experience system", async ({ page }) => {
  await page.goto("/experience");
  const main = page.locator("main");
  await expect(page.getByRole("heading", { level: 1, name: "来自真实企业项目的一线经验" })).toBeVisible();
  await expect(main.getByText("核心团队累计参与20+个企业级项目", { exact: true })).toBeVisible();
  await expect(main.getByText(
    "官网精选展示其中8个具有代表性的真实项目经验，覆盖医药、新能源、金属、化工、大宗物料、制造、物流和航空快递等行业场景。",
    { exact: true },
  )).toBeVisible();
  await expect(main.getByText(/不局限于单一TMS产品/)).toBeVisible();

  const anchors = [
    "medical-campus-logistics",
    "global-supply-chain",
    "weighing-yard-management",
    "chemical-digitalization",
    "bulk-material-transport",
    "pickup-scheduling",
    "logistics-dispatch",
    "air-express-mobile",
  ];
  await expect(main.locator(".experience-case-nav a")).toHaveCount(8);
  const navigationLabels = [
    "医药制造 园区物流与内部运输调度",
    "新能源及光伏 全球供应链运输与费用协同",
    "金属制造 称重异常与智能出入场",
    "化工及危险品 订单、运输与费用数字化",
    "大宗物料 运输、称重与车辆轨迹监管",
    "摩托车制造 取货计划与自动调度",
    "物流行业 自动配载与运输调度",
    "航空快递 移动运输作业系统",
  ];
  for (const [index, anchor] of anchors.entries()) {
    await expect(main.locator(`.experience-case-nav a[href="#${anchor}"]`)).toHaveCount(1);
    await expect(main.getByRole("link", { name: navigationLabels[index] })).toBeVisible();
    await expect(main.locator(`#${anchor}`)).toHaveCount(1);
  }
  expect(await main.locator("#medical-campus-logistics").evaluate(
    (element) => getComputedStyle(element).scrollMarginTop,
  )).not.toBe("0px");

  await expect(main.locator(".featured-experience-case")).toHaveCount(3);
  for (const heading of [
    "园区物流协同与内部运输调度平台",
    "全球供应链运输与费用协同平台",
    "称重异常与智能出入场系统",
    "订单、运输与费用数字化管理平台",
    "大宗物料运输、称重与车辆轨迹监管平台",
    "制造业取货计划与自动调度",
    "物流企业自动配载与运输调度",
    "航空快递移动运输作业",
  ]) {
    await expect(main.getByRole("heading", { name: heading })).toBeVisible();
  }
  for (const anchor of anchors.slice(0, 3)) {
    const project = main.locator(`#${anchor}`);
    const disclosure = project.locator(".featured-case-disclosure");
    if (await disclosure.getAttribute("open") === null) await disclosure.locator("summary").click();
    for (const section of ["项目背景", "核心问题", "核心团队职责", "建设内容", "项目结果"]) {
      await expect(project.getByRole("heading", { name: section })).toBeVisible();
    }
    await expect(project.getByRole("heading", { name: "项目范围与已确认事实" })).toBeVisible();
  }
  await expect(main.locator("#medical-campus-logistics").getByText(
    "项目负责人（技术方案与交付）",
    { exact: true },
  )).toBeVisible();
  await expect(main.locator("#weighing-yard-management").getByText(
    "项目负责人（技术方案与交付）",
    { exact: true },
  )).toBeVisible();
  await expect(main.getByText(
    "核心团队成员分别承担业务方案、项目推进、技术方案和系统交付职责",
    { exact: true },
  )).toBeVisible();
  for (const anchor of anchors.slice(3, 7)) {
    const project = main.locator(`#${anchor}`);
    const disclosure = project.locator(".supporting-case-disclosure");
    if (await disclosure.getAttribute("open") === null) await disclosure.locator("summary").click();
    for (const label of ["原来的问题", "核心团队参与", "建设内容", "最终变化"]) {
      await expect(project.getByText(label, { exact: true })).toBeVisible();
    }
  }
  const airExpress = main.locator("#air-express-mobile");
  const airExpressDisclosure = airExpress.locator(".supporting-case-disclosure");
  if (await airExpressDisclosure.getAttribute("open") === null) await airExpressDisclosure.locator("summary").click();
  await expect(airExpress.getByText("核心开发", { exact: true })).toBeVisible();
  await expect(airExpress.getByText(
    "核心团队成员曾参与航空快递运输管理移动端开发，支持现场及移动业务操作。",
    { exact: true },
  )).toBeVisible();
  await expect(airExpress.getByText(/扫码|签收|轨迹|节点反馈|司机端|项目结果/)).toHaveCount(0);
  await expect(main.locator(".experience-capability-matrix article")).toHaveCount(12);
  for (const capability of [
    "订单与发货需求",
    "库存与仓储",
    "园区物流",
    "运输执行",
    "内部车辆与叉车",
    "自动配载与调度",
    "费用与账单",
    "异常预警",
    "经营报表",
    "移动作业",
    "ERP、OMS、WMS、API、EDI及外部系统连接",
    "现场设备与道闸联动",
  ]) {
    await expect(main.getByRole("heading", { name: capability, exact: true })).toBeVisible();
  }
  await expect(main.getByText(/不代表相关企业与数程信息科技（常州）有限公司存在现有客户、合作或品牌授权关系/)).toBeVisible();
  await expect(main.getByText(/天合光能|威高集团|华峰铝业|克莱恩化工|爱城置业|大长江集团|瑞源物流|民航快递/)).toHaveCount(0);
  await expect(main.locator("img, .case-media")).toHaveCount(0);
});

test("experience cases render as visually distinct chapters", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single cross-viewport visual hierarchy audit");

  for (const width of [1920, 1440, 1366, 1024, 768, 390, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/experience");

    const featuredCases = page.locator(".featured-experience-case");
    await expect(featuredCases).toHaveCount(3);
    for (const project of await featuredCases.all()) {
      await expect(project.locator(":scope > .featured-case-header")).toHaveCount(1);
      await expect(project.locator(".featured-case-body")).toHaveCount(1);
      await expect(project.locator(".featured-case-footer")).toHaveCount(1);
      await expect(project).toHaveAttribute("aria-labelledby", /-title$/);
    }

    const featuredLayout = await page.locator(".featured-experience-list").evaluate((list) => {
      const projects = [...list.querySelectorAll<HTMLElement>(":scope > article")];
      const style = getComputedStyle(list);
      return {
        gap: Number.parseFloat(style.rowGap),
        firstBorder: Number.parseFloat(getComputedStyle(projects[0]).borderTopWidth),
        sectionBackground: getComputedStyle(list.closest("section")!).backgroundColor,
        cardBackground: getComputedStyle(projects[0]).backgroundColor,
        chapterDistance: projects[1].getBoundingClientRect().top - projects[0].getBoundingClientRect().bottom,
      };
    });
    const minimumFeaturedGap = width > 900 ? 64 : width > 600 ? 48 : 36;
    expect(featuredLayout.gap, `${width}px featured chapter gap`).toBeGreaterThanOrEqual(minimumFeaturedGap);
    expect(featuredLayout.chapterDistance, `${width}px chapter distance`).toBeGreaterThanOrEqual(
      featuredLayout.gap - 1,
    );
    expect(featuredLayout.firstBorder, `${width}px featured emphasis`).toBeGreaterThanOrEqual(4);
    expect(featuredLayout.sectionBackground).not.toBe(featuredLayout.cardBackground);

    const supportingCases = page.locator(".project-case-card");
    await expect(supportingCases).toHaveCount(5);
    for (const project of await supportingCases.all()) {
      await expect(project.locator(":scope > .supporting-case-header")).toHaveCount(1);
      await expect(project.locator(".supporting-case-body")).toHaveCount(1);
    }

    const supportingGrid = await page.locator(".other-project-grid").evaluate((grid) => ({
      columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
      gap: Number.parseFloat(getComputedStyle(grid).gap),
      cardBorder: Number.parseFloat(
        getComputedStyle(grid.querySelector(".project-case-card")!).borderTopWidth,
      ),
    }));
    const expectedSupportingColumns = width > 900 ? 3 : width > 600 ? 2 : 1;
    expect(supportingGrid.columns, `${width}px supporting columns`).toBe(expectedSupportingColumns);
    expect(supportingGrid.gap).toBeGreaterThanOrEqual(18);
    expect(supportingGrid.cardBorder).toBeGreaterThanOrEqual(3);

    const capabilityGap = await page.locator(".experience-capability-matrix").evaluate(
      (matrix) => Number.parseFloat(getComputedStyle(matrix).gap),
    );
    expect(capabilityGap).toBeGreaterThanOrEqual(12);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow, `${width}px horizontal overflow`).toBe(false);
  }
});

test("global supply chain case presents its confirmed six-phase evolution", async ({ page }) => {
  await page.goto("/experience");
  const project = page.locator("#global-supply-chain");
  const disclosure = project.locator(".featured-case-disclosure");
  if (page.viewportSize()!.width <= 600) {
    if (await disclosure.getAttribute("open") === null) await disclosure.locator("summary").click();
  } else {
    await expect(disclosure).toHaveAttribute("open", "");
  }

  for (const metadata of [
    ["时间", "2021—2026"],
    ["项目阶段", "累计六期建设"],
    ["业务范围", "国内及海外业务"],
    ["状态", "持续运行与迭代中"],
  ]) {
    await expect(project.locator("dt", { hasText: metadata[0] })).toBeVisible();
    await expect(project.locator("dd", { hasText: metadata[1] })).toBeVisible();
  }

  await expect(project.getByText(/最初以国内运输为主，随着业务持续发展，逐步扩展至欧洲、北美、中东和非洲/)).toBeVisible();
  await expect(project.locator(".case-problem-list li")).toHaveCount(9);
  await expect(project.locator(".case-responsibility p")).toHaveCount(3);
  await expect(project.locator(".case-solution-grid > article")).toHaveCount(7);

  const evolution = project.locator(".case-evolution");
  await expect(evolution.getByRole("heading", { name: "从国内运输到全球供应链协同" })).toBeVisible();
  await expect(evolution.getByText(
    "2021—2026累计推进六期建设，系统随业务区域和管理范围持续扩展。",
    { exact: true },
  )).toBeVisible();
  await expect(evolution.locator("li")).toHaveCount(6);
  for (const stage of [
    "国内运输业务线上化",
    "发货需求与仓储运输协同",
    "国际运输及外部合作方协同",
    "欧洲当地运输业务扩展",
    "北美、中东和非洲业务扩展",
    "费用、结算、财务及经营数据持续完善",
  ]) {
    await expect(evolution.getByText(stage, { exact: true })).toBeVisible();
  }

  for (const fact of [
    "2021—2026",
    "累计六期建设",
    "国内及海外业务",
    "欧洲、北美、中东、非洲",
    "项目范围内承运商协同",
    "持续运行与迭代中",
  ]) {
    await expect(project.locator(".case-scale").getByText(fact, { exact: true })).toBeVisible();
  }
  await expect(project.locator(".case-outcome p")).toHaveCount(3);
  await expect(project.getByText(/完全统一|彻底解决|大幅降低|显著节省|全球所有业务|百分之百自动对接/)).toHaveCount(0);
  await expect(project.getByText(/订单数量|用户数量|仓库数量|承运商数量|四大洲/)).toHaveCount(0);
});

test("booking safely falls back to a direct call when the service is not configured", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /15 分钟/ }).click();
  await expect(page.getByText("在线预约正在配置中，现阶段可直接拨打 131 8273 0823 与数程沟通。", { exact: true })).toBeVisible();
  await expect(page.locator("#booking").getByRole("link", { name: "立即拨打" })).toHaveAttribute("href", "tel:13182730823");
  await expect(page.getByLabel("预约日期")).toHaveCount(0);
  await expect(page.getByText(/503|环境变量|Supabase|技术错误/)).toHaveCount(0);
});

test("project experience and delivery timing claims stay consistent across public pages", async ({ page }) => {
  await page.goto("/");
  const proof = page.locator(".proof");
  const mobile = page.viewportSize()!.width <= 600;
  await expect(proof.getByText("来自企业级项目的一线经验", { exact: true }))[mobile ? "toBeAttached" : "toBeVisible"]();
  await expect(proof.getByText(
    "核心团队项目经验覆盖订单、仓储、园区物流、运输执行、自动调度、费用管理、异常预警和多系统协同。",
    { exact: true },
  ))[mobile ? "toBeAttached" : "toBeVisible"]();
  for (const direction of [
    "全球供应链与多区域协同",
    "园区物流与内部作业",
    "自动调度与异常管理",
    "多系统及软硬件连接",
  ]) {
    await expect(proof.getByText(direction, { exact: true }))[mobile ? "toBeAttached" : "toBeVisible"]();
  }

  const deliverySection = mobile
    ? page.locator(".home-desktop-delivery")
    : page.getByRole("heading", {
      name: "先判断，后投入；先看见，再开发",
    }).locator("..").locator("..");
  for (const statement of [
    "核心需求和基础资料明确后，10天内提供可交互原型。",
    "原型可以点击和体验主要页面及业务流程，用于提前确认系统方向、使用方式和业务逻辑。",
    "原型和项目范围确认后，再进入正式开发。",
  ]) {
    await expect(deliverySection.getByText(statement, { exact: true }))[mobile ? "toBeAttached" : "toBeVisible"]();
  }
  await expect(deliverySection.getByText(/通常约4周形成首个可用版本/))[mobile ? "toBeAttached" : "toBeVisible"]();
  if (mobile) {
    await expect(page.locator(".home-mobile-delivery").getByRole("heading", { name: "10天内看原型" })).toBeVisible();
  }

  await expect(page.getByText(
    "核心需求和基础资料明确后，通常在10天内提供可交互原型。客户可以提前体验主要页面和业务流程，确认方向后再决定是否进入正式开发。",
    { exact: true },
  )).toBeAttached();
  await expect(page.getByText(
    "交互原型和项目范围确认后，根据复杂度分阶段开发。简单项目在核心需求明确、资料齐全的情况下，通常约4周形成首个可用版本；复杂项目会按照模块分阶段交付。",
    { exact: true },
  )).toBeAttached();

  await page.goto("/solutions");
  for (const statement of [
    "核心需求和基础资料明确后，10天内提供可交互原型。",
    "原型和项目范围确认后，再进入正式开发。",
  ]) {
    await expect(page.getByText(statement, { exact: true })).toBeVisible();
  }

  await page.goto("/about");
  if (page.viewportSize()!.width <= 600) {
    await expect(page.locator(".about-mobile-trust").getByText("20+", { exact: true })).toBeVisible();
    await expect(page.locator(".about-mobile-trust").getByText("企业项目经验", { exact: true })).toBeVisible();
  } else {
    await expect(page.locator(".about-experience-summary:visible")).toHaveText("核心团队累计参与20+个企业级项目");
    await expect(page.locator(".about-capabilities:visible").getByText(
      "官网精选展示其中8个具有代表性的真实项目经验",
      { exact: true },
    )).toBeVisible();
  }

  for (const path of ["/", "/experience", "/about", "/solutions"]) {
    await page.goto(path);
    await expect(page.getByText("核心团队累计参与8个真实企业项目", { exact: true })).toHaveCount(0);
  }
});

test("homepage hero keeps its visual hierarchy across launch widths", async ({ page }) => {
  for (const width of [1920, 1440, 1366, 1024, 768, 390, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const pageWidth = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(pageWidth.scrollWidth, `${width}px page overflow`).toBeLessThanOrEqual(pageWidth.clientWidth);
    const titleParts = page.locator(".hero h1 > *:visible");
    await expect(titleParts).toHaveCount(2);
    for (const part of await titleParts.all()) {
      const metrics = await part.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          display: style.display,
          height: element.getBoundingClientRect().height,
          lineHeight: Number.parseFloat(style.lineHeight),
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
        };
      });
      expect(metrics.display, `${width}px title part display`).toBe("block");
      expect(metrics.scrollWidth, `${width}px title part overflow`).toBeLessThanOrEqual(metrics.clientWidth);
      expect(metrics.height, `${width}px title part height`).toBeLessThanOrEqual(
        metrics.lineHeight * (width >= 768 ? 1.15 : 2.15),
      );
    }
    const gridColumnCount = await page.locator(".hero-grid").evaluate(
      (grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length,
    );
    expect(gridColumnCount, `${width}px hero columns`).toBe(width >= 1366 ? 2 : 1);
    await expect(page.locator(".hero-advantages article")).toHaveCount(3);
    await expect(page.locator(".featured-project-link")).toHaveCount(3);
    const rightTypography = await page.locator(".featured-case").evaluate((card) => ({
      body: Number.parseFloat(getComputedStyle(card.querySelector(".featured-case-summary p")!).fontSize),
      project: Number.parseFloat(getComputedStyle(card.querySelector(".featured-project-link strong")!).fontSize),
    }));
    expect(rightTypography.body, `${width}px preview body font`).toBeGreaterThanOrEqual(14);
    expect(rightTypography.project, `${width}px preview project font`).toBeGreaterThanOrEqual(15);
    if (width >= 1366) {
      const heights = await page.locator(".hero-grid").evaluate((grid) => ({
        copy: grid.querySelector(".hero-copy")!.getBoundingClientRect().height,
        card: grid.querySelector(".featured-case")!.getBoundingClientRect().height,
      }));
      expect(heights.card, `${width}px preview card balance`).toBeLessThanOrEqual(heights.copy + 80);
    }
    for (const action of await page.locator(".hero-copy .button").all()) {
      expect(await action.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
    }
    if (width <= 768) {
      await page.locator(".hero-copy .button-row").evaluate((element) => {
        document.documentElement.style.scrollBehavior = "auto";
        element.scrollIntoView({ block: "center" });
      });
      const overlap = await page.evaluate(() => {
        const actionBounds = document.querySelector(".hero-copy .button-row")!.getBoundingClientRect();
        const fixedBarBounds = document.querySelector(".mobile-cta")!.getBoundingClientRect();
        return Math.max(0, actionBounds.bottom - fixedBarBounds.top);
      });
      expect(overlap, `${width}px fixed phone bar overlap`).toBe(0);
    }
  }
});

test("experience anchors remain visible below the fixed header", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single cross-viewport anchor audit");
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/experience");
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
    });
    const link = page.locator('a[href="#global-supply-chain"]:visible').first();
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#global-supply-chain$/);
    const position = await page.evaluate(() => ({
      headerBottom: document.querySelector(".site-header")!.getBoundingClientRect().bottom,
      targetTop: document.querySelector("#global-supply-chain")!.getBoundingClientRect().top,
    }));
    expect(position.targetTop, `${width}px anchored heading visibility`).toBeGreaterThanOrEqual(
      position.headerBottom,
    );
  }
});

test("mobile navigation keeps calling and every destination within thumb reach", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"), "mobile-only navigation check");
  await page.goto("/");

  const phone = page.getByRole("link", { name: "直接拨打业务电话" });
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", "tel:13182730823");
  expect(await phone.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);

  const menu = page.locator(".menu-button");
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAccessibleName("打开菜单");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(menu).toHaveAccessibleName("关闭菜单");
  const mobileNav = page.getByRole("dialog", { name: "网站导航" });
  await expect(mobileNav).toBeVisible();
  const closeButton = mobileNav.getByRole("button", { name: "关闭菜单", exact: true });
  await expect(closeButton).toBeFocused();
  expect(await closeButton.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
  expect(await page.locator("main").evaluate((element) => (element as HTMLElement).inert)).toBe(true);
  for (const label of ["首页", "解决方案", "项目经验", "关于数程", "联系与预约"]) {
    const link = mobileNav.getByRole("link", { name: label, exact: true });
    await expect(link).toBeVisible();
    expect(await link.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
  }
  await expect(mobileNav.getByRole("link", { name: "隐私政策", exact: true })).toBeVisible();
  await mobileNav.locator(".mobile-nav-call").focus();
  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();
  expect(await page.locator("body").evaluate((body) => getComputedStyle(body).overflow)).toBe("hidden");

  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  expect(await page.locator("main").evaluate((element) => (element as HTMLElement).inert)).toBe(false);
  expect(await page.locator("body").evaluate((body) => getComputedStyle(body).overflow)).not.toBe("hidden");

  await menu.click();
  await mobileNav.getByRole("button", { name: "关闭菜单", exact: true }).click();
  await expect(mobileNav).toBeHidden();

  await menu.click();
  await page.mouse.click(8, 120);
  await expect(mobileNav).toBeHidden();

  await menu.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(mobileNav).toBeHidden();
  expect(await page.locator("body").evaluate((body) => getComputedStyle(body).overflow)).not.toBe("hidden");
  await expect(page.locator(".desktop-nav")).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await menu.click();
  await mobileNav.getByRole("link", { name: "解决方案", exact: true }).click();
  await expect(page).toHaveURL(/\/solutions$/);
  await expect(mobileNav).toBeHidden();
  await expect(page.locator(".mobile-cta")).toBeVisible();
});

test("mobile conversion bar stays safe, balanced, and clear across public pages", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single cross-viewport mobile conversion audit");
  test.setTimeout(90_000);

  for (const width of [320, 360, 375, 390, 414, 430, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of [...pages.map((item) => item.path), "/this-page-does-not-exist"]) {
      await page.goto(path);
      const bar = page.locator(".mobile-cta");
      await expect(bar).toBeVisible();
      const phone = bar.getByRole("link", { name: "直接电话", exact: true });
      const booking = bar.getByRole("link", { name: "预约沟通", exact: true });
      await expect(phone).toHaveAttribute("href", "tel:13182730823");
      await expect(booking).toHaveAttribute("href", "/contact#booking");

      const layout = await bar.evaluate((element) => {
        const links = [...element.querySelectorAll("a")];
        const style = getComputedStyle(element);
        const first = links[0].getBoundingClientRect();
        const second = links[1].getBoundingClientRect();
        return {
          position: style.position,
          bottom: Number.parseFloat(style.bottom),
          firstHeight: first.height,
          secondHeight: second.height,
          widthDifference: Math.abs(first.width - second.width),
        };
      });
      expect(layout.position).toBe("fixed");
      expect(layout.bottom).toBe(0);
      expect(layout.firstHeight).toBeGreaterThanOrEqual(52);
      expect(layout.secondHeight).toBeGreaterThanOrEqual(52);
      expect(layout.widthDifference).toBeLessThanOrEqual(1);

      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
      const overlap = await page.evaluate(() => {
        const content = document.querySelector(".footer-bottom")!.getBoundingClientRect();
        const barBounds = document.querySelector(".mobile-cta")!.getBoundingClientRect();
        return Math.max(0, content.bottom - barBounds.top);
      });
      expect(overlap, `${path} at ${width}px footer overlap`).toBe(0);
    }
  }

  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  await expect(page.locator(".mobile-cta")).toBeHidden();
});

test("phone layouts favor readable single-column decisions over compressed desktop grids", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single phone-layout audit");
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto("/");
  expect(await page.locator(".problem-grid").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  )).toBe(2);
  for (const selector of [".solution-grid", ".difference-list", ".demo-grid"]) {
    const columns = await page.locator(selector).evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(columns, selector).toBe(1);
  }
  for (const selector of [".problem-card p", ".solution-card p", ".hero-description p"]) {
    const size = await page.locator(selector).first().evaluate(
      (element) => Number.parseFloat(getComputedStyle(element).fontSize),
    );
    expect(size, selector).toBeGreaterThanOrEqual(14);
  }

  await page.goto("/solutions");
  for (const link of await page.locator(".anchor-nav a").all()) {
    expect(await link.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
  }
  expect(await page.locator(".detail-grid").first().evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  )).toBe(1);

  await page.goto("/about");
  expect(await page.locator(".principle-grid:visible").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  )).toBe(1);

  await page.goto("/contact");
  for (const option of await page.locator(".duration-options button").all()) {
    expect(await option.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(52);
  }

  await page.goto("/this-page-does-not-exist");
  for (const action of await page.locator(".not-found .button").all()) {
    expect(await action.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(48);
  }
});

test("long project evidence is progressive on phones and complete on larger screens", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single responsive disclosure audit");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/experience");
  const featured = page.locator(".featured-case-disclosure");
  await expect(featured).toHaveCount(3);
  await expect(featured.nth(0)).not.toHaveAttribute("open", "");
  await expect(featured.nth(1)).not.toHaveAttribute("open", "");
  await expect(featured.nth(2)).not.toHaveAttribute("open", "");
  await expect(featured.nth(0).locator(".featured-case-body")).toBeHidden();
  await featured.nth(0).locator("summary").click();
  await expect(featured.nth(0).locator(".featured-case-body")).toBeVisible();
  await expect(featured.nth(1).locator(".featured-case-body")).toBeHidden();
  await featured.nth(1).locator("summary").click();
  await expect(featured.nth(1).locator(".featured-case-body")).toBeVisible();
  await expect(featured.nth(1).getByRole("heading", { name: "项目结果" })).toBeVisible();

  const supporting = page.locator(".supporting-case-disclosure");
  await expect(supporting).toHaveCount(5);
  await expect(supporting.first()).not.toHaveAttribute("open", "");
  await expect(supporting.first().locator(".supporting-case-body")).toBeHidden();
  await supporting.first().locator("summary").click();
  await expect(supporting.first().locator(".supporting-case-body")).toBeVisible();

  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/experience");
  for (const disclosure of await page.locator(".featured-case-disclosure, .supporting-case-disclosure").all()) {
    await expect(disclosure).toHaveAttribute("open", "");
    await expect(disclosure.locator("summary")).toBeHidden();
  }
});

test("experience disclosures are collapsed in server HTML before mobile hydration", async ({ request }) => {
  const response = await request.get("/experience");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  const featuredDisclosureTags = html.match(/<details[^>]*featured-case-disclosure[^>]*>/g) ?? [];
  expect(featuredDisclosureTags).toHaveLength(3);
  expect(featuredDisclosureTags.every((tag) => !/\sopen(?:=|\s|>)/.test(tag))).toBeTruthy();
});

test("mobile acquisition views surface trust, decisions, and quick contact before detail", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single mobile acquisition audit");
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto("/");
  const trust = page.locator(".mobile-hero-trust");
  await expect(trust).toBeVisible();
  await expect(trust.locator("img")).toBeVisible();
  await expect(page.locator(".hero-mobile-description")).toHaveText(
    "把分散在表格和群消息里的订单、库存、发货与经营数据接起来，减少漏单、传错和反复确认。",
  );
  await expect(page.locator(".hero-mobile-prototype")).toContainText("10天内先看可交互原型");
  await expect(page.locator(".hero-advantages")).toBeHidden();
  await expect(trust.getByText("数程｜核心团队真实项目经验", { exact: true })).toBeVisible();
  await expect(trust.locator(".mobile-trust-metric")).toHaveCount(3);
  await expect(trust.getByText("20+", { exact: true })).toBeVisible();
  await expect(trust.getByText("8个", { exact: true })).toBeVisible();
  await expect(trust.getByText("8类", { exact: true })).toBeVisible();
  await expect(trust.getByText("代表项目：全球供应链运输与费用协同平台", { exact: true })).toBeVisible();
  await expect(trust.getByText("2021—2026，累计六期建设，持续运行与迭代中。", { exact: true })).toBeVisible();
  await expect(trust.getByText("核心团队成员过往参与项目，客户信息因保密要求采用行业化描述。", { exact: true })).toBeVisible();
  const mobileProblems = page.locator(".home-page .problem-card:visible");
  await expect(mobileProblems).toHaveCount(4);
  for (const title of ["订单变化没人知道", "库存数据对不上", "发货进度看不清", "报表依赖人工整理"]) {
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }
  await expect(page.locator(".home-mobile-delivery li")).toHaveCount(4);
  await expect(page.locator(".home-mobile-featured-projects article")).toHaveCount(3);
  await expect(page.locator(".home-page .proof")).toBeHidden();
  await expect(page.locator(".home-page .home-business-demo")).toBeHidden();
  await expect(page.locator(".home-page .home-desktop-delivery")).toBeHidden();

  await page.goto("/solutions");
  await expect(page.locator(".mobile-solution-card")).toHaveCount(6);
  const solutionDisclosures = page.locator(".solution-mobile-detail");
  await expect(solutionDisclosures).toHaveCount(6);
  await expect(solutionDisclosures.first()).not.toHaveAttribute("open", "");
  await solutionDisclosures.first().locator("summary").click();
  await expect(solutionDisclosures.first().getByText("常见现状", { exact: true })).toBeVisible();

  await page.goto("/experience");
  await expect(page.locator(".experience-mobile-overview")).toBeVisible();
  await expect(page.locator(".experience-mobile-featured-links a")).toHaveCount(3);
  await expect(page.locator(".featured-case-mobile-summary")).toHaveCount(3);
  await expect(page.locator(".featured-case-mobile-summary>div")).toHaveCount(3);

  await page.goto("/about");
  await expect(page.locator(".about-mobile-trust article")).toHaveCount(3);
  await expect(page.locator(".about-mobile-trust").getByText("20+", { exact: true })).toBeVisible();
  await expect(page.locator(".about-mobile-trust").getByText("6+", { exact: true })).toBeVisible();
  await expect(page.locator(".about-mobile-trust").getByText("多年", { exact: true })).toBeVisible();
  const directions = page.locator(".about-mobile-directions article");
  await expect(directions).toHaveCount(4);
  for (const direction of ["业务理解", "系统设计", "开发交付", "持续优化"]) {
    await expect(page.locator(".about-mobile-directions").getByRole("heading", { name: direction, exact: true })).toBeVisible();
  }
  await expect(page.locator(".about-desktop-only.about-capabilities")).toBeHidden();
  const aboutOrder = await page.locator(".about-page").evaluate((element) => ({
    capabilities: element.querySelector<HTMLElement>(".about-mobile-directions")!.getBoundingClientRect().top,
    principles: element.querySelector<HTMLElement>(".about-mobile-only.about-principles")!.getBoundingClientRect().top,
  }));
  expect(aboutOrder.capabilities).toBeLessThan(aboutOrder.principles);

  await page.goto("/contact");
  const quick = page.locator(".contact-mobile-quick");
  await expect(quick).toBeVisible();
  await expect(quick.getByRole("link", { name: "立即拨打" })).toHaveAttribute("href", "tel:13182730823");
  await expect(quick.getByRole("link", { name: "预约15分钟" })).toHaveAttribute("href", "/contact?duration=15#booking");
  await expect(quick.getByRole("link", { name: "预约30分钟" })).toHaveAttribute("href", "/contact?duration=30#booking");
});

test("mobile header presents the complete Shucheng brand at a memorable size", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single mobile brand audit");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const brand = page.getByRole("link", { name: "数程首页" });
  const mark = brand.locator(".header-brand-mark");
  await expect(mark).toBeVisible();
  await expect.poll(() => mark.evaluate(
    (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
  )).toBeTruthy();
  await expect(mark).toHaveAttribute("alt", "");
  await expect(brand.getByText("数程", { exact: true })).toBeVisible();
  const dimensions = await brand.evaluate((element) => {
    const image = element.querySelector("img")!;
    const name = element.querySelector<HTMLElement>(".header-brand-name")!;
    return {
      markHeight: image.getBoundingClientRect().height,
      nameSize: Number.parseFloat(getComputedStyle(name).fontSize),
      headerHeight: document.querySelector(".site-header")!.getBoundingClientRect().height,
    };
  });
  expect(dimensions.markHeight).toBeGreaterThanOrEqual(34);
  expect(dimensions.markHeight).toBeLessThanOrEqual(38);
  expect(dimensions.nameSize).toBeGreaterThanOrEqual(22);
  expect(dimensions.headerHeight).toBeGreaterThanOrEqual(64);
  expect(dimensions.headerHeight).toBeLessThanOrEqual(68);

  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  await expect(page.locator(".header-logo .header-logo-legacy")).toBeVisible();
  await expect(page.locator(".header-logo .header-brand-name")).toBeVisible();
  await expect(page.locator(".header-logo .header-brand-name")).toHaveText("数程");
  await expect(page.locator(".header-logo .header-brand-mark")).toBeHidden();
});

test("booking fields remain usable at 320px and release space while the keyboard is active", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single compact-form audit");
  await page.setViewportSize({ width: 320, height: 700 });
  await page.route("**/api/availability**", (route) => {
    const hasDate = new URL(route.request().url()).searchParams.has("date");
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(hasDate ? {
        slots: [{ start: "2026-08-03T09:00:00+08:00", time: "09:00", available: true }],
      } : { available: true, slots: [] }),
    });
  });

  await page.goto("/contact");
  await page.getByRole("button", { name: /15 分钟/ }).click();
  await page.getByLabel("预约日期").selectOption({ index: 1 });
  await page.getByRole("button", { name: "09:00", exact: true }).click();
  await page.getByRole("button", { name: "下一步" }).click();

  const name = page.getByLabel(/称呼/);
  await expect(page.getByLabel(/手机号/)).toHaveAttribute("type", "tel");
  await expect(page.getByLabel(/手机号/)).toHaveAttribute("inputmode", "tel");
  await name.focus();
  expect(await name.evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(16);
  await expect(page.locator(".mobile-cta")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await name.evaluate((element) => element.blur());
  await expect(page.locator(".mobile-cta")).toBeVisible();
});

test("all pages fit the eleven launch viewports with readable text and the correct navigation mode", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "single cross-viewport audit");
  test.setTimeout(90_000);
  for (const width of [1920, 1440, 1366, 1024, 768, 430, 414, 390, 375, 360, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const item of pages) {
      await page.goto(item.path);
      const dimensions = await page.evaluate(() => {
        const clippedText = [...document.querySelectorAll<HTMLElement>("main h1, main h2, main h3, main .button")]
          .filter((element) => element.getBoundingClientRect().width > 0)
          .filter((element) => element.scrollWidth > element.clientWidth + 1)
          .map((element) => element.textContent?.trim().slice(0, 30));
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          clippedText,
        };
      });
      expect(dimensions.scrollWidth, `${item.path} at ${width}px`).toBeLessThanOrEqual(dimensions.clientWidth);
      expect(dimensions.clippedText, `${item.path} clipped text at ${width}px`).toEqual([]);
    }
    await page.goto("/");
    await expect(page.locator(".featured-project-link")).toHaveCount(3);
    await expect(page.locator(".featured-case-index, .featured-case-preview")).toHaveCount(0);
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

test("public project experience stays anonymous and shows the homepage capability directions", async ({ page }) => {
  for (const path of ["/", "/experience"]) {
    await page.goto(path);
    await expect(page.getByText(/天合光能/)).toHaveCount(0);
    await expect(page.locator(".case-media, img[alt*='客户'], img[alt*='项目截图']")).toHaveCount(0);
  }
  await page.goto("/");
  await expect(page.getByAltText("抽象的企业数据与供应链连接网络")).toHaveCount(1);
  const proof = page.locator(".proof");
  for (const direction of [
    "全球供应链与多区域协同",
    "园区物流与内部作业",
    "自动调度与异常管理",
    "多系统及软硬件连接",
  ]) {
    if (page.viewportSize()!.width <= 600) {
      await expect(proof.getByText(direction, { exact: true })).toBeAttached();
    } else {
      await expect(proof.getByText(direction, { exact: true })).toBeVisible();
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
