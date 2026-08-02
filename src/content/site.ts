export const company = {
  brand: "数程",
  fullName: "数程信息科技（常州）有限公司",
  phone: "13182730823",
  phoneDisplay: "131 8273 0823",
  technicalPhone: "15556405612",
  technicalPhoneDisplay: "155 5640 5612",
  address: "江苏省常州市新北区三井街道东经120路198号北航天街4幢3111室",
  email: "leonardowang115@gmail.com",
} as const;

export const navigation = [
  { href: "/", label: "首页" },
  { href: "/solutions", label: "解决方案" },
  { href: "/experience", label: "项目经验" },
  { href: "/about", label: "关于数程" },
] as const;

export const problems = [
  { n: "01", icon: "orders", title: "发货变化依赖人工传递", mobileTitle: "订单变化没人知道", text: "订单一改，仓库、运输和业务人员要逐一通知。", impact: "容易漏传、错发，交付时间失去控制。", mobileImpact: "容易漏单、错发或重复沟通。" },
  { n: "02", icon: "inventory", title: "库存数据不能完全相信", mobileTitle: "库存数据对不上", text: "系统数、表格数和实际库存经常对不上。", impact: "可能多备货、少发货，资金被库存占用。", mobileImpact: "影响发货判断，可能造成缺货或积压。" },
  { n: "03", icon: "transport", title: "运输过程看不清", mobileTitle: "发货进度看不清", text: "车辆、节点和异常散落在微信与电话里。", impact: "客户追问时无法及时回答，异常处理滞后。", mobileImpact: "客户询问时只能临时找人确认。" },
  { n: "04", icon: "reports", title: "报表依赖人工整理", mobileTitle: "报表依赖人工整理", text: "每周重复复制、核对、合并多份表格。", impact: "数据出来得晚，经营判断可能基于旧信息。", mobileImpact: "月底才能发现问题，经营判断滞后。" },
  { n: "05", icon: "integration", title: "系统之间仍靠人搬数据", mobileTitle: "系统之间仍靠人搬数据", text: "ERP、进销存和业务表格各自独立。", impact: "重复录入增加工作量，也制造新的错误。", mobileImpact: "重复录入增加工作量，也制造新的错误。" },
] as const;

export const solutions = [
  { id: "orders", title: "订单与发货管理", intro: "把订单变化、库存判断和发货安排连起来。", current: "订单变更靠群消息传递，发货计划散落在表格中。", impact: "漏发、错发、延误，客户承诺难以兑现。", approach: "梳理订单到交付节点，建立校验、提醒与协同规则。", deliverables: "订单台账、发货计划、异常提醒、过程留痕。" },
  { id: "inventory", title: "库存与仓储管理", intro: "让库存数量、位置和可用状态更可信。", current: "账实差异难追溯，多个仓库口径不一致。", impact: "库存积压与缺货同时发生，占用现金。", approach: "统一库存口径，连接出入库动作与业务单据。", deliverables: "库存看板、出入库流程、盘点工具、预警规则。" },
  { id: "transport", title: "运输过程管理", intro: "让运输节点、异常和责任清晰可见。", current: "运输状态靠电话询问，异常没有统一记录。", impact: "处理滞后，客户体验和交付稳定性受损。", approach: "围绕关键节点建立跟踪、提醒和异常闭环。", deliverables: "运输台账、节点跟踪、异常处理、承运商分析。" },
  { id: "reports", title: "报表与数据管理", intro: "把重复整理变成及时、可追溯的数据。", current: "数据来自多张表，计算口径因人而异。", impact: "报表慢且容易错，影响利润和现金判断。", approach: "明确指标口径，自动汇集和校验业务数据。", deliverables: "经营看板、专题报表、数据校验、导出工具。" },
  { id: "integration", title: "现有系统连接与改造", intro: "尽量利用已有投入，减少重复录入。", current: "ERP、进销存与业务工具相互隔离。", impact: "员工反复搬运数据，系统价值无法发挥。", approach: "评估接口与数据条件，补齐现有系统的薄弱环节。", deliverables: "系统接口、数据同步、流程改造、辅助工具。" },
  { id: "custom", title: "其他业务管理工具", intro: "针对真实管理难点，做轻量、够用的工具。", current: "标准软件太重，表格又无法支撑多人协作。", impact: "关键流程依赖个人经验，规模扩大后风险上升。", approach: "先用原型验证，再按优先级持续迭代。", deliverables: "业务原型、定制工具、权限流程、部署支持。" },
] as const;

export const deliveryTiming = {
  prototypeTitle: "10天内看到原型",
  prototypeCondition: "核心需求和基础资料明确后，提供可点击、可体验的交互原型。",
  mobilePrototypeLead: "不会提系统需求也没关系，核心需求和资料明确后，",
  mobilePrototypeEmphasis: "10天内先看可交互原型",
  mobilePrototypeTail: "，确认方向后再开发。",
  mobileDeliveryPrototypeCondition: "核心需求和基础资料明确后，先提供可点击、可体验的交互原型。",
  prototypeCommitment: "核心需求和基础资料明确后，10天内提供可交互原型。",
  prototypeExplanation:
    "原型可以点击和体验主要页面及业务流程，用于提前确认系统方向、使用方式和业务逻辑。",
  developmentGate: "原型和项目范围确认后，再进入正式开发。",
  firstVersion:
    "交互原型和项目范围确认后，根据项目复杂度分阶段开发。简单项目在核心需求明确、资料齐全的情况下，通常约4周形成首个可用版本；复杂项目将按照模块分阶段交付。",
  prototypeFaq:
    "核心需求和基础资料明确后，通常在10天内提供可交互原型。客户可以提前体验主要页面和业务流程，确认方向后再决定是否进入正式开发。",
  firstVersionFaq:
    "交互原型和项目范围确认后，根据复杂度分阶段开发。简单项目在核心需求明确、资料齐全的情况下，通常约4周形成首个可用版本；复杂项目会按照模块分阶段交付。",
} as const;

export const faqs = [
  { q: "数程是否只做供应链？", a: "不是。供应链是核心专业经验，但我们会从实际业务问题出发，也可建设其他业务管理工具。" },
  { q: "是否必须更换现有 ERP？", a: "不一定。我们会先评估已有系统，能连接、改造或补充的，优先利用现有投入。" },
  { q: "多久可以看到原型？", a: deliveryTiming.prototypeFaq },
  { q: "正式系统需要多久？", a: deliveryTiming.firstVersionFaq },
  { q: "是否可以远程交付？", a: "可以，全国均支持远程沟通与交付；长三角及重要项目可安排现场沟通。" },
  { q: "第一次沟通是否收费？", a: "首次 15 或 30 分钟初步沟通不收费，用于了解现状并判断是否值得继续投入。" },
] as const;

export const unpublishedReferences = [
  { name: "英文品牌", published: false },
  { name: "企业微信", published: false },
  { name: "其他客户名称与量化成果", published: false },
] as const;
