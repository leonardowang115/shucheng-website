"use client";

import { useState } from "react";

const stages = ["订单变更", "库存重新校验", "发货计划拆分", "仓库任务同步", "运输安排更新", "异常提醒", "报表更新", "全过程留痕"];
export function BusinessDemo() {
  const [stage, setStage] = useState(2);
  return <div className="demo-card">
    <div className="demo-toolbar"><span className="demo-label">业务场景演示 · 模拟数据</span><span>订单 SO-2026-0721</span><span className="status">处理中</span></div>
    <div className="demo-grid">
      <div className="demo-summary"><small>客户订单数量</small><strong>800 <s>件</s> → 1,200 <s>件</s></strong><p>承诺发货：7月30日</p></div>
      <div className="warehouse"><div><small>常州仓</small><strong>可用 720</strong><span>分配 700</span></div><div><small>苏州仓</small><strong>可用 680</strong><span>分配 500</span></div></div>
    </div>
    <div className="demo-stages" role="tablist" aria-label="订单处理阶段">{stages.map((x, i) => <button role="tab" aria-selected={stage === i} key={x} onClick={() => setStage(i)}><i>{i < stage ? "✓" : i + 1}</i><span>{x}</span></button>)}</div>
    <p className="demo-note">当前：{stages[stage]}。所有变化均保留操作时间、责任人与前后数据。</p>
  </div>;
}
