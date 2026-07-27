import Link from "next/link";

export default function NotFound() {
  return <section className="not-found">
    <div className="shell not-found-content">
      <p className="eyebrow">404 · 页面不存在</p>
      <h1>页面未找到</h1>
      <p>您访问的页面可能已移动、删除，或地址输入有误。您可以返回首页继续了解数程，或直接与我们沟通。</p>
      <div className="button-row">
        <Link className="button" href="/">返回首页</Link>
        <Link className="button button-outline" href="/contact">联系数程</Link>
      </div>
    </div>
  </section>;
}
