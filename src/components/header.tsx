"use client";

import { useState } from "react";
import Link from "next/link";
import { company, navigation } from "@/content/site";
import { AnalyticsLink } from "./analytics-link";

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="shell nav-row">
      <Link href="/" className="logo" aria-label="数程首页"><span>数</span>程</Link>
      <nav className="desktop-nav" aria-label="主导航">
        {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="nav-actions">
        <AnalyticsLink href={`tel:${company.phone}`} event="phone_click" className="phone-link">业务沟通<br/><strong>{company.phoneDisplay}</strong></AnalyticsLink>
        <AnalyticsLink href="/contact#booking" event="booking_open" className="button button-small">预约通话</AnalyticsLink>
      </div>
      <button className="menu-button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><span className="sr-only">打开菜单</span><i/><i/><i/></button>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="移动端导航">
      {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <Link href="/contact" onClick={() => setOpen(false)}>联系与预约</Link>
    </nav>}
  </header>;
}
