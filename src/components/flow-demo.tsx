"use client";

import { useEffect, useState } from "react";

const steps = [
  ["业务发生变化", "客户调整订单后，不再依赖人工逐一转告。"],
  ["识别影响范围", "库存、发货、仓库和运输安排同步重新校验。"],
  ["相关人员协同", "业务、仓库和运输负责人看到同一版本的信息。"],
  ["经营结果留痕", "变化原因、执行过程与最终结果进入经营记录。"],
] as const;

export function FlowDemo() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = steps.slice(1).map((_, i) => window.setTimeout(() => setActive(i + 1), (i + 1) * 650));
    return () => timers.forEach(clearTimeout);
  }, []);
  return <div className="flow-panel">
    <div className="flow-top"><span>一次变化，如何影响经营</span><i>点击查看</i></div>
    <div className="flow-steps">{steps.map(([title], i) => <button key={title} className={i === active ? "active" : i < active ? "done" : ""} onClick={() => setActive(i)}><span>{i < active ? "✓" : i + 1}</span>{title}</button>)}</div>
    <div className="flow-detail"><span>当前说明</span><p>{steps[active][1]}</p></div>
  </div>;
}
