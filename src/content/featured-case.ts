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
  published: boolean;
  level: "featured" | "industry" | "other";
  clientLabel: string;
  title: string;
  industry?: string;
  role?: string;
  period?: string;
  status?: string;
  summary: string;
  metrics?: CaseMetric[];
  detailMetrics?: string[];
  background?: string[];
  problems?: string[];
  solutions?: Array<{
    title: string;
    shortTitle?: string;
    description: string;
    homeDescription?: string;
  }>;
  result?: string[];
  compactResult?: string;
  capabilities?: string[];
  media?: CaseMedia[];
};

export const experienceDisclaimer =
  "以上内容为数程核心团队成员过往参与的真实项目经验，不代表相关企业与数程信息科技（常州）有限公司存在现有客户、合作或品牌授权关系。部分项目因保密要求采用行业化描述。";

export const compactExperienceDisclaimer =
  "核心团队成员过往参与项目，客户信息因保密要求采用行业化描述。";

export const featuredProjectCase: ProjectCase = {
  id: "pharma-campus-logistics",
  published: true,
  level: "featured",
  clientLabel: "某大型医药集团",
  title: "园区物流协同与内部运输调度",
  industry: "医药制造",
  role: "项目负责人（技术方案与交付）",
  period: "2026年初",
  status: "已正式上线并持续运行",
  summary:
    "将外来车辆预约、园区排队、月台安排、内部运输车辆和叉车作业连接到统一协同流程。",
  metrics: [
    { value: "15个园区", label: "覆盖范围" },
    { value: "约20个月台", label: "作业节点" },
    { value: "约50台内部运输车辆与叉车", label: "协同设备合计" },
    { value: "持续运行中", label: "项目状态" },
  ],
  detailMetrics: [
    "覆盖约15个园区",
    "涉及约20个月台",
    "协同约50台内部运输车辆与叉车",
    "2026年初正式上线",
    "当前持续运行",
  ],
  background: [
    "客户在多个园区同时存在供应商车辆、外部取送货车辆、内部运输车辆、停车区域、装卸月台和叉车作业。",
    "不同环节原本主要依赖门岗、仓库、月台和现场人员通过电话及线下方式进行协调，车辆到场、月台安排、内部运输和叉车任务之间缺少统一的任务与状态信息。",
  ],
  problems: [
    "外来车辆到场前缺少统一预约和作业信息",
    "司机进入园区后难以快速确认联系人、停车区域和装卸月台",
    "停车场和月台缺少统一排队与叫号机制",
    "门岗需要反复核验车辆、人员和运输任务",
    "内部运输车辆依赖人工分配任务",
    "叉车任务依赖现场沟通，容易发生等待、遗漏和重复确认",
    "外来车辆、内部车辆和叉车作业状态相互割裂",
  ],
  solutions: [
    {
      title: "车辆预约与园区准入",
      shortTitle: "车辆预约与入场",
      description:
        "统一登记司机、车辆、到场时间、运输任务和货物信息，为门岗查验及后续作业提供依据。",
      homeDescription:
        "统一登记司机、车辆、到场时间和运输任务，为门岗查验和后续作业提供依据。",
    },
    {
      title: "排队、叫号与月台协同",
      shortTitle: "排队叫号与月台协同",
      description:
        "管理到场车辆排队、叫号、停车区域、装卸月台和现场作业状态。",
      homeDescription:
        "统一管理停车区域、车辆排队、叫号和装卸月台安排。",
    },
    {
      title: "内部运输自动调度",
      description:
        "根据每日任务量、取货地址、送货地址和车型，为园区内部车辆生成并分配运输任务。",
      homeDescription:
        "根据任务量、取送货地址和车型，为园区内部车辆自动分配运输任务。",
    },
    {
      title: "叉车作业协同",
      shortTitle: "叉车作业自动分发",
      description:
        "根据不同月台和作业规则生成叉车任务，并记录任务接收、执行和完成状态。",
      homeDescription:
        "根据月台和作业规则生成叉车任务，并记录接收、执行和完成状态。",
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
  compactResult:
    "外来车辆、内部运输车辆和叉车使用同一套任务与状态信息，减少园区现场反复协调和作业遗漏。",
};

export const projectCases: ProjectCase[] = [
  featuredProjectCase,
  {
    id: "renewable-global-supply-chain",
    published: true,
    level: "featured",
    clientLabel: "某大型新能源企业",
    title: "全球供应链运输与费用协同平台",
    summary:
      "核心团队成员曾参与跨事业部、跨区域供应链业务系统建设，将发货需求、国内运输、国际运输、海外当地运输、运输执行、费用计费和经营数据纳入统一流程。",
    capabilities: [
      "发货需求协同",
      "国内及国际运输",
      "海外本地执行",
      "运输费用管理",
      "经营报表",
      "多系统协同",
    ],
    result: [
      "为不同事业部和不同区域的运输执行、费用管理及数据分析提供统一的业务和数据基础。",
    ],
  },
  {
    id: "metal-weighing-gate",
    published: true,
    level: "featured",
    clientLabel: "某金属制造集团",
    title: "称重异常与智能出入场系统",
    summary:
      "核心团队成员参与多工厂收发货、车辆进出场、多次过磅、重量异常预警和道闸自动控制系统建设。",
    capabilities: [
      "多工厂收发货",
      "车辆进出场",
      "多次过磅",
      "重量异常预警",
      "智能道闸",
      "门岗与仓库协同",
    ],
    result: [
      "通过过磅异常规则降低多发、漏发和重量异常风险，并通过业务状态与道闸联动，减少门岗及仓管的重复查验。",
    ],
  },
  {
    id: "chemical-order-transport-finance",
    published: true,
    level: "industry",
    clientLabel: "某化工及危险品企业",
    title: "订单、运输与费用数字化管理平台",
    summary:
      "客户此前主要依赖Excel和线下单据保存运输及财务数据，难以统一查询、统计和分析。核心团队参与建设Web及微信公众号应用，将采购订单、运输单据、运输节点和财务相关数据纳入线上管理，并支持业务数据查询和可视化。",
    capabilities: [
      "采购订单",
      "运输单据",
      "节点跟踪",
      "费用数据",
      "Web",
      "微信公众号",
    ],
    result: [
      "将原本分散在表格和纸质单据中的业务信息形成可查询、可统计和可追踪的数据流程。",
    ],
  },
  {
    id: "bulk-material-tracking",
    published: true,
    level: "industry",
    clientLabel: "某大宗物料企业",
    title: "大宗物料运输、称重与车辆轨迹监管平台",
    summary:
      "核心团队参与原料及成品砂石运输管理系统建设，将车辆运输任务、过磅数据和车辆轨迹进行关联。",
    capabilities: [
      "原料运输",
      "成品运输",
      "车辆任务",
      "过磅数据",
      "运输轨迹",
      "微信小程序",
    ],
    result: [
      "帮助企业识别车辆多跑、漏跑和错跑等异常执行情况，降低运输记录与实际执行不一致的风险。",
    ],
  },
  {
    id: "air-express-mobile",
    published: true,
    level: "other",
    clientLabel: "某航空快递企业",
    title: "航空快递移动作业系统",
    summary:
      "核心团队成员曾参与航空快递运输管理移动端开发，支持现场及移动业务操作。",
  },
  {
    id: "manufacturing-pickup-scheduling",
    published: true,
    level: "other",
    clientLabel: "某摩托车制造企业",
    title: "制造业取货计划与自动调度系统",
    summary:
      "根据取货日历和业务规则生成配载及调度安排，减少完全依赖人工制定车辆任务的情况。",
  },
  {
    id: "logistics-loading-scheduling",
    published: true,
    level: "other",
    clientLabel: "某物流企业",
    title: "物流企业自动配载与运输调度系统",
    summary:
      "根据运输任务和业务规则生成车辆执行安排，支持基础自动配载和调度。",
  },
];

export const experiencePositioning = {
  role:
    "核心团队成员曾以项目负责人、项目技术负责人及核心开发角色，参与多个企业级供应链和业务系统项目。",
  capability:
    "数程核心团队具备企业供应链执行、园区物流、仓储协同、运输管理、自动调度、费用管理、异常预警和多系统集成等真实项目经验。",
  scope:
    "围绕订单、库存、仓储、园区、运输、车辆、叉车、费用和经营数据，建设或改造企业实际使用的业务系统。",
} as const;

export const experiencePageIntro =
  "核心团队成员曾以项目负责人、项目技术负责人及核心开发角色，参与新能源、医药、金属、化工、制造、快递和物流等行业的企业级供应链和业务系统建设。";

export const experiencePageCoverage =
  "项目经验覆盖订单、仓储、园区、运输、车辆、叉车、自动调度、费用管理、异常预警、数据报表和多系统连接，不局限于单一TMS产品。";

export const experienceCapabilities = [
  { title: "订单与需求", description: "订单、发货需求和业务变化协同。" },
  { title: "库存与仓储", description: "库存、出入库、仓库及作业任务管理。" },
  { title: "运输执行", description: "运输计划、车辆、节点和承运商协同。" },
  { title: "园区物流", description: "车辆预约、排队、门岗、停车场和月台管理。" },
  { title: "内部作业", description: "厂内车辆、叉车和作业任务调度。" },
  { title: "费用管理", description: "费率、计费、账单和费用核对。" },
  { title: "异常管理", description: "重量、轨迹、状态和业务规则预警。" },
  { title: "数据报表", description: "经营报表、数据统计和可视化。" },
  { title: "系统连接", description: "ERP、OMS、WMS、API、EDI及第三方系统连接。" },
] as const;

export const homeExperienceDirections = [
  {
    title: "全球供应链与多系统协同",
    description:
      "覆盖发货需求、国内及国际运输、海外当地执行、费用管理和经营数据协同。",
  },
  {
    title: "园区物流与内部作业调度",
    description:
      "连接车辆预约、排队叫号、月台、内部运输车辆和叉车作业。",
  },
  {
    title: "异常管理与软硬件联动",
    description:
      "通过称重规则、业务状态、异常预警和道闸设备连接现场作业。",
  },
] as const;
