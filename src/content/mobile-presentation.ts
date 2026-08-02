import type { BusinessIconName } from "@/components/icons";
import { projectExperienceSummary } from "@/content/featured-case";
import { deliveryTiming } from "@/content/site";

export const aboutMobilePresentation = {
  metrics: [
    { value: projectExperienceSummary.totalLabel, label: "企业项目经验" },
    { value: "6+", label: "行业场景覆盖" },
    { value: "多年", label: "供应链数字化经验" },
  ],
  directions: [
    { title: "业务理解", description: "先判断真正影响经营的问题。", icon: "process" },
    { title: "系统设计", description: "让流程、页面和数据关系先清楚。", icon: "prototype" },
    { title: "开发交付", description: "按确认范围分阶段开发和上线。", icon: "delivery" },
    { title: "持续优化", description: "根据实际使用反馈继续迭代。", icon: "integration" },
  ] satisfies ReadonlyArray<{
    title: string;
    description: string;
    icon: BusinessIconName;
  }>,
} as const;

export const homeMobileDelivery = [
  { title: "先聊清问题", description: "不需要提前准备完整需求。" },
  { title: "10天内看原型", description: deliveryTiming.mobileDeliveryPrototypeCondition },
  { title: "确认方向和范围", description: "确认流程、页面和阶段边界。" },
  { title: "开发与分阶段交付", description: "按照已确认范围逐步开发、测试和上线。" },
] as const;
