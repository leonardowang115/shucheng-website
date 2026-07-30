export type CaseMetric = {
  value: string;
  label: string;
};

export type CaseMedia = {
  src: string;
  alt: string;
  caption?: string;
  type?: "screenshot" | "diagram";
};

export type ProjectCase = {
  id: string;
  number: string;
  published: boolean;
  level: "featured" | "industry" | "other";
  clientLabel: string;
  industry: string;
  shortTitle: string;
  title: string;
  detailTitle?: string;
  shortSummary: string;
  summary: string;
  role?: string;
  responsibility?: string;
  period?: string;
  status?: string;
  capabilities: string[];
  previewCapabilities?: string[];
  previewFacts?: string[];
  heroPreview?: {
    title: string;
    fact: string;
  };
  metrics?: CaseMetric[];
  detailMetrics?: string[];
  background?: string[];
  problems?: string[];
  problemSummary?: string;
  participation?: string;
  buildSummary?: string;
  changeSummary?: string;
  confirmedScope?: string;
  solutions?: Array<{
    title: string;
    description: string;
  }>;
  result?: string[];
  media?: CaseMedia[];
};

export const experienceDisclaimer =
  "以上内容为数程核心团队成员过往参与的真实项目经验，不代表相关企业与数程信息科技（常州）有限公司存在现有客户、合作或品牌授权关系。部分项目因保密要求采用行业化描述。";

export const compactExperienceDisclaimer =
  "核心团队成员过往参与项目，客户信息因保密要求采用行业化描述。";

const totalProjectLabel = "20+";
const selectedCaseCount = 8;

export const projectExperienceSummary = {
  totalLabel: totalProjectLabel,
  unitLabel: "企业级项目",
  headline: `核心团队累计参与${totalProjectLabel}个企业级项目`,
  cardDescription: "核心团队累计参与的企业级项目",
  selectedCaseCount,
  description: `官网精选展示其中${selectedCaseCount}个具有代表性的真实项目经验`,
  selectedCasesDescription:
    `官网精选展示其中${selectedCaseCount}个具有代表性的真实项目经验，覆盖医药、新能源、金属、化工、大宗物料、制造、物流和航空快递等行业场景。`,
  industries: "覆盖新能源、医药、制造、化工、物流等行业的真实业务场景。",
  featuredProjectIds: [
    "medical-campus-logistics",
    "global-supply-chain",
    "weighing-yard-management",
  ],
} as const;

const medicalCampusLogistics: ProjectCase = {
  id: "medical-campus-logistics",
  number: "01",
  published: true,
  level: "featured",
  clientLabel: "某大型医药集团",
  industry: "医药制造",
  shortTitle: "园区物流与内部运输调度",
  title: "园区物流协同与内部运输调度",
  detailTitle: "园区物流协同与内部运输调度平台",
  shortSummary:
    "将车辆预约、园区排队、月台安排、内部运输车辆和叉车作业连接到统一协同流程。",
  summary:
    "将车辆预约、园区排队、月台安排、内部运输车辆和叉车作业连接到统一协同流程。",
  role: "项目负责人（技术方案与交付）",
  period: "2026年初",
  status: "已正式上线并持续运行",
  capabilities: ["车辆预约", "排队叫号", "内部运输调度", "叉车任务分发"],
  previewFacts: ["15个园区", "约20个月台", "约50台车辆与叉车", "持续运行中"],
  heroPreview: {
    title: "园区物流与内部运输调度",
    fact: "15个园区 · 约20个月台 · 车辆与叉车协同",
  },
  metrics: [
    { value: "15个园区", label: "覆盖范围" },
    { value: "约20个月台", label: "作业节点" },
    { value: "约50台车辆与叉车", label: "协同设备合计" },
    { value: "2026年初上线", label: "上线时间" },
    { value: "持续运行中", label: "项目状态" },
  ],
  detailMetrics: [
    "约15个园区",
    "约20个月台",
    "约50台内部运输车辆与叉车",
    "持续运行中",
  ],
  background: [
    "客户在多个园区同时存在供应商车辆、外部取送货车辆、内部运输车辆、停车区域、装卸月台和叉车作业。",
    "车辆预约、入场查验、排队叫号、月台安排、内部运输和叉车任务原本分散在不同岗位和沟通渠道中，缺少统一的任务与状态信息。",
  ],
  problems: [
    "外来车辆到场前缺少统一预约和作业信息",
    "司机进入园区后难以快速确认联系人、停车区域和装卸月台",
    "停车场和月台缺少统一排队、叫号和作业安排",
    "门岗需要反复核验车辆、人员和运输任务",
    "内部运输车辆依赖人工分配任务",
    "叉车任务依赖电话和现场沟通",
    "外部车辆、内部车辆和叉车作业状态相互割裂",
  ],
  responsibility:
    "核心团队成员担任项目负责人，负责整体技术方案、开发团队组织、核心功能推进、测试支持和上线交付。",
  solutions: [
    {
      title: "车辆预约与园区准入",
      description:
        "统一登记司机、车辆、到场时间、运输任务和货物信息，为门岗查验及后续作业提供依据。",
    },
    {
      title: "排队、叫号与月台协同",
      description:
        "统一管理到场车辆排队、叫号、停车区域、装卸月台和现场作业状态。",
    },
    {
      title: "内部运输自动调度",
      description:
        "根据每日任务量、取货地址、送货地址和车型，为园区内部车辆生成并分配运输任务。",
    },
    {
      title: "叉车作业协同",
      description:
        "根据不同月台和作业规则生成叉车任务，并记录任务接收、执行和完成状态。",
    },
    {
      title: "全过程状态管理",
      description:
        "连接预约、入场、排队、月台作业、内部运输和叉车执行状态，支持过程查询和历史追溯。",
    },
  ],
  result: [
    "车辆预约、园区排队、月台安排、内部运输和叉车作业被连接到统一协同流程中，不同岗位能够依据同一套任务和状态信息开展工作。",
    "系统支持减少司机找人、车辆无序等待、月台安排冲突、任务遗漏和现场反复确认等问题，使园区物流过程更加清晰、规范和可追踪。",
  ],
};

const globalSupplyChain: ProjectCase = {
  id: "global-supply-chain",
  number: "02",
  published: true,
  level: "featured",
  clientLabel: "某大型新能源企业",
  industry: "新能源及光伏",
  shortTitle: "全球供应链运输与费用协同",
  title: "全球供应链运输与费用协同",
  detailTitle: "全球供应链运输与费用协同平台",
  shortSummary:
    "将发货需求、国内运输、国际运输、海外当地运输、运输执行、费用计费和经营数据纳入统一流程。",
  summary:
    "核心团队成员曾参与跨事业部、跨区域供应链业务系统建设，将发货需求、国内运输、国际运输、海外当地运输、运输执行、费用计费和经营数据纳入统一流程。",
  role: "核心团队成员分别承担业务方案、项目推进、技术方案和系统交付职责",
  capabilities: [
    "发货需求协同",
    "国内运输",
    "国际运输",
    "海外当地运输",
    "运输执行",
    "运输费用",
    "经营报表",
    "OMS、WMS、ERP、关务及外部系统协同",
  ],
  previewCapabilities: ["国内及国际运输", "海外当地执行", "运输费用", "多系统协同"],
  previewFacts: ["跨事业部、跨区域", "国内、国际与海外当地运输"],
  heroPreview: {
    title: "全球供应链运输与费用协同",
    fact: "国内、国际与海外当地运输统一管理",
  },
  detailMetrics: [
    "跨事业部、跨区域",
    "国内、国际与海外当地运输",
    "运输执行与费用协同",
    "多系统及外部合作方连接",
  ],
  background: [
    "企业供应链业务覆盖多个事业部、国内运输、中国发往海外的国际运输，以及海外当地运输执行。",
    "发货需求、运输过程、外部合作方、费用计费和经营报表涉及多个部门、地区及系统，需要建立统一的业务和数据流程。",
  ],
  problems: [
    "不同事业部的发货需求和执行规则存在差异",
    "国内、国际和海外当地运输缺少统一管理视角",
    "运输执行状态分散在不同人员、系统和外部合作方",
    "运输费用、账单和业务执行数据难以统一关联",
    "OMS、WMS、ERP、关务及外部合作方系统需要协同",
    "跨国家、语言、时区和业务规则增加项目复杂度",
  ],
  responsibility:
    "核心团队成员参与业务调研、方案设计、跨部门协调、技术方案、开发推进、测试上线、推广和持续运维，形成业务与技术协同的完整交付链路。",
  solutions: [
    { title: "发货需求和订单协同", description: "连接不同事业部的发货需求、订单信息和执行规则。" },
    { title: "国内运输执行", description: "管理国内运输任务和执行状态。" },
    { title: "国际运输管理", description: "管理中国发往海外的国际运输业务。" },
    { title: "海外当地运输执行", description: "支持海外当地运输业务进入统一管理流程。" },
    { title: "仓储及合作方协同", description: "连接仓储、承运商及外部合作方。" },
    { title: "节点、异常和POD", description: "统一管理运输节点、异常和POD信息。" },
    { title: "运输费用和账单", description: "关联运输执行、计费、费用和账单管理。" },
    { title: "经营报表和数据分析", description: "为经营数据统计和分析提供一致的数据基础。" },
    { title: "多系统连接", description: "连接OMS、WMS、ERP、关务及外部系统。" },
  ],
  result: [
    "将不同事业部、不同区域和不同运输方式中的业务与费用信息纳入统一流程，为运输执行、费用管理、异常处理和经营数据分析提供一致的数据基础。",
  ],
};

const weighingYardManagement: ProjectCase = {
  id: "weighing-yard-management",
  number: "03",
  published: true,
  level: "featured",
  clientLabel: "某金属制造集团",
  industry: "金属制造",
  shortTitle: "称重异常与智能出入场",
  title: "称重异常与智能出入场",
  detailTitle: "称重异常与智能出入场系统",
  shortSummary:
    "连接多工厂收发货、车辆进出、多次过磅、异常预警和道闸自动控制。",
  summary:
    "核心团队成员参与多工厂收发货、车辆进出、多次过磅、重量异常预警和道闸自动控制系统建设。",
  role: "项目负责人（技术方案与交付）",
  capabilities: [
    "收发货管理",
    "车辆进出场",
    "多次过磅",
    "重量异常规则",
    "异常预警",
    "自动道闸",
    "门岗与仓库协同",
  ],
  previewCapabilities: ["多次过磅", "异常预警", "智能道闸", "门岗与仓库协同"],
  previewFacts: ["多工厂收发货", "业务状态与道闸联动"],
  heroPreview: {
    title: "称重异常与智能出入场",
    fact: "多次过磅预警 · 门岗协同 · 道闸联动",
  },
  detailMetrics: [
    "多工厂收发货",
    "车辆进出场与多次过磅",
    "重量异常规则和预警",
    "业务状态与道闸联动",
  ],
  background: [
    "客户多个工厂存在大量收货、发货、车辆进出场和多次过磅作业。车辆、货物、重量、门岗和仓库之间需要进行严格核对。",
  ],
  problems: [
    "车辆进出场过程中存在多次过磅",
    "重量异常依赖仓管和门岗人工核对",
    "多发、漏发及重量差异存在业务风险",
    "车辆、人员和货物查验工作繁杂",
    "道闸放行与业务状态缺少自动协同",
  ],
  responsibility:
    "核心团队成员担任项目负责人，负责整体技术方案、开发团队组织、异常规则设计、设备联动和上线交付。",
  solutions: [
    { title: "多工厂收发货管理", description: "统一管理多个工厂的收货和发货信息。" },
    { title: "车辆进出场管理", description: "连接车辆、人员、货物和进出场业务状态。" },
    { title: "多次过磅数据记录", description: "记录车辆多次过磅数据并关联运输业务。" },
    { title: "重量异常规则和预警", description: "依据过磅数据识别重量异常并发出预警。" },
    { title: "现场岗位协同", description: "支持仓库、门岗及业务人员协同处理。" },
    { title: "道闸设备连接", description: "连接业务系统与道闸设备。" },
    { title: "自动控制放行", description: "根据业务状态自动控制抬杆和落杆。" },
  ],
  result: [
    "通过多次过磅异常规则降低多发、漏发和重量异常风险，并通过业务状态与道闸设备联动，减少仓管及门岗的重复查验工作。",
  ],
};

const chemicalDigitalization: ProjectCase = {
  id: "chemical-digitalization",
  number: "04",
  published: true,
  level: "industry",
  clientLabel: "某化工及危险品企业",
  industry: "化工及危险品",
  shortTitle: "订单、运输与费用数字化",
  title: "订单、运输与费用数字化",
  detailTitle: "订单、运输与费用数字化管理平台",
  shortSummary:
    "将原本分散在Excel和线下单据中的采购订单、运输节点及财务数据纳入线上管理。",
  summary:
    "客户此前主要依赖Excel和线下单据保存运输及财务数据，难以统一查询、统计和分析。核心团队参与建设Web及微信公众号应用，将采购订单、运输单据、运输节点和财务相关数据纳入线上管理。",
  capabilities: ["采购订单", "运输单据", "节点跟踪", "费用数据", "Web", "微信公众号"],
  previewCapabilities: ["采购订单", "运输节点", "费用数据", "Web与微信公众号"],
  previewFacts: ["Excel与线下单据改造", "Web与微信公众号应用"],
  problemSummary:
    "客户没有专门的数字化管理系统，运输数据和财务数据主要保存在Excel及线下单据中，难以统一整理、查询和分析。",
  participation: "项目负责人（技术方案与交付）",
  buildSummary:
    "建设Web及微信公众号应用，将采购订单、运输单据、运输节点、费用和财务相关数据纳入线上管理。",
  changeSummary:
    "原本分散在表格和纸质单据中的数据形成可查询、可统计和可追踪的业务流程。",
};

const bulkMaterialTransport: ProjectCase = {
  id: "bulk-material-transport",
  number: "05",
  published: true,
  level: "industry",
  clientLabel: "某大宗物料企业",
  industry: "大宗物料",
  shortTitle: "运输、称重与车辆轨迹监管",
  title: "运输、称重与车辆轨迹监管",
  detailTitle: "大宗物料运输、称重与车辆轨迹监管平台",
  shortSummary:
    "将车辆任务、过磅数据和运输轨迹关联起来，识别多跑、漏跑和错跑等异常执行情况。",
  summary:
    "核心团队参与原料及成品砂石运输管理系统建设，将车辆运输任务、过磅数据和车辆轨迹进行关联。",
  capabilities: ["原料运输", "成品运输", "车辆任务", "过磅数据", "运输轨迹", "微信小程序"],
  previewCapabilities: ["运输任务", "过磅数据", "车辆轨迹", "异常监管"],
  previewFacts: ["任务、过磅与轨迹关联", "异常执行识别"],
  problemSummary:
    "原料及成品运输依赖车辆执行，企业难以统一判断车辆是否按照计划完成运输，以及是否存在多跑、漏跑或错跑。",
  participation: "项目负责人（技术方案与交付）",
  buildSummary:
    "将运输任务、过磅数据和车辆轨迹进行关联，并通过Web及微信小程序支持现场操作。",
  changeSummary:
    "帮助企业识别异常运输执行情况，降低运输记录与实际作业不一致的风险。",
};

const pickupScheduling: ProjectCase = {
  id: "pickup-scheduling",
  number: "06",
  published: true,
  level: "other",
  clientLabel: "某摩托车制造企业",
  industry: "摩托车制造",
  shortTitle: "取货计划与自动调度",
  title: "取货计划与自动调度",
  detailTitle: "制造业取货计划与自动调度",
  shortSummary: "根据取货日历和业务规则生成车辆配载及调度安排。",
  summary:
    "根据取货日历和业务规则生成配载及调度安排，减少完全依赖人工制定车辆任务的情况。",
  capabilities: ["取货日历", "配载规则", "车辆调度"],
  previewFacts: ["根据取货日历生成安排"],
  problemSummary: "取货任务和车辆安排依赖人工根据取货日历制定。",
  participation: "自动调度模块负责人或核心开发",
  buildSummary: "根据取货日历和业务规则生成车辆配载及调度安排。",
  changeSummary:
    "减少完全依赖人工制定车辆任务的情况，使取货计划和车辆执行安排更加规范。",
};

const logisticsDispatch: ProjectCase = {
  id: "logistics-dispatch",
  number: "07",
  published: true,
  level: "other",
  clientLabel: "某物流企业",
  industry: "物流行业",
  shortTitle: "自动配载与运输调度",
  title: "自动配载与运输调度",
  detailTitle: "物流企业自动配载与运输调度",
  shortSummary:
    "根据运输任务和业务规则生成车辆执行安排，支持基础自动配载和调度。",
  summary:
    "根据运输任务和业务规则生成车辆执行安排，支持基础自动配载和调度。",
  capabilities: ["运输任务", "自动配载", "调度安排"],
  previewFacts: ["按运输任务与业务规则生成安排"],
  problemSummary: "运输任务需要人工判断车辆和执行安排。",
  participation: "配载调度模块负责人或核心开发",
  buildSummary: "根据运输任务和业务规则生成基础配载及车辆调度安排。",
  changeSummary: "支持运输任务更快形成车辆执行计划。",
};

const airExpressMobile: ProjectCase = {
  id: "air-express-mobile",
  number: "08",
  published: true,
  level: "other",
  clientLabel: "某航空快递企业",
  industry: "航空快递",
  shortTitle: "移动运输作业系统",
  title: "移动运输作业系统",
  detailTitle: "航空快递移动运输作业",
  shortSummary:
    "核心团队成员曾参与航空快递运输管理移动端开发，支持现场及移动业务操作。",
  summary:
    "核心团队成员曾参与航空快递运输管理移动端开发，支持现场及移动业务操作。",
  capabilities: ["移动作业", "运输业务", "现场操作"],
  previewFacts: ["运输管理移动端", "现场及移动业务操作"],
  participation: "核心开发",
  confirmedScope:
    "核心团队成员曾参与航空快递运输管理移动端开发，支持现场及移动业务操作。",
};

export const projectCases: ProjectCase[] = [
  medicalCampusLogistics,
  globalSupplyChain,
  weighingYardManagement,
  chemicalDigitalization,
  bulkMaterialTransport,
  pickupScheduling,
  logisticsDispatch,
  airExpressMobile,
];

export const selectedProjectCases = projectCases.filter((project) => project.published);

if (selectedProjectCases.length !== projectExperienceSummary.selectedCaseCount) {
  throw new Error(
    `精选项目配置为${projectExperienceSummary.selectedCaseCount}个，当前发布${selectedProjectCases.length}个。`,
  );
}

export const featuredProjectCase = medicalCampusLogistics;

export const experiencePositioning = {
  coverage:
    "项目经验涉及订单、仓储、园区、运输、车辆、叉车、自动调度、费用管理、异常预警、移动作业、经营报表和多系统连接，不局限于单一TMS产品。",
} as const;

export const experiencePageIntro =
  "核心团队成员曾以项目负责人、项目技术负责人及核心开发角色，参与多个行业的企业级供应链和业务系统建设。";

export const experienceCapabilities = [
  { title: "订单与发货需求", description: "订单、发货需求和业务变化协同。" },
  { title: "库存与仓储", description: "库存、出入库、仓库及作业任务管理。" },
  { title: "园区物流", description: "车辆预约、排队、门岗、停车场和月台管理。" },
  { title: "运输执行", description: "运输计划、车辆、节点和承运商协同。" },
  { title: "内部车辆与叉车", description: "厂内车辆、叉车和作业任务协同。" },
  { title: "自动配载与调度", description: "依据任务和业务规则生成执行安排。" },
  { title: "费用与账单", description: "费率、计费、账单和费用核对。" },
  { title: "异常预警", description: "重量、轨迹、状态和业务规则预警。" },
  { title: "经营报表", description: "经营报表、数据统计和可视化。" },
  { title: "移动作业", description: "支持现场及移动业务操作。" },
  { title: "ERP、OMS、WMS、API、EDI及外部系统连接", description: "连接企业已有系统及外部合作方数据。" },
  { title: "现场设备与道闸联动", description: "连接道闸等现场设备，并依据业务状态协同控制。" },
] as const;

export const homeExperienceDirections = [
  {
    title: "全球供应链与多区域协同",
    description:
      "覆盖发货需求、国内及国际运输、海外当地执行、费用管理和经营数据协同。",
  },
  {
    title: "园区物流与内部作业",
    description:
      "连接车辆预约、排队叫号、月台、内部运输车辆和叉车作业。",
  },
  {
    title: "自动调度与异常管理",
    description:
      "依据业务规则生成执行安排，并通过状态和数据变化识别异常。",
  },
  {
    title: "多系统及软硬件连接",
    description:
      "连接ERP、OMS、WMS、外部系统和道闸等现场设备。",
  },
] as const;
