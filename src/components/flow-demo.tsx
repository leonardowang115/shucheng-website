"use client";

import { useEffect, useState } from "react";

const steps = [
  ["客户调整订单", "客户将数量从 800 件调整为 1,200 件。"],
  ["重新校验库存", "系统发现常州仓库存不足，并找到苏州仓可用库存。"],
  ["调整发货计划", "将发货任务拆分为两个仓库，保持交付时间不变。"],
  ["同步仓库和运输安排", "两个仓库收到任务，运输计划同步更新。"],
  ["通知相关人员", "业务、仓库和运输负责人收到同一版本的信息。"],
  ["报表保留记录", "变更原因、执行过程和最终结果完整留痕。"],
] as const;

export function FlowDemo() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = steps.slice(1).map((_, i) => window.setTimeout(() => setActive(i + 1), (i + 1) * 650));
    return () => timers.forEach(clearTimeout);
  }, []);
  return <div className="flow-panel">
    <div className="flow-top"><span>订单变化处理流程</span><i>自动演示</i></div>
    <div className="flow-steps">{steps.map(([title], i) => <button key={title} className={i === active ? "active" : i < active ? "done" : ""} onClick={() => setActive(i)}><span>{i < active ? "✓" : i + 1}</span>{title}</button>)}</div>
    <div className="flow-detail"><span>当前说明</span><p>{steps[active][1]}</p></div>
  </div>;
}
