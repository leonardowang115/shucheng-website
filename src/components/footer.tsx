import Link from "next/link";
import { company, navigation } from "@/content/site";
import { AnalyticsLink } from "./analytics-link";
import { Phone } from "./icons";

export function Footer() {
  return <>
    <footer className="footer">
      <div className="shell footer-grid">
        <div><Link href="/" className="logo logo-light"><span>数</span>程</Link><p>根据真实业务，建设真正有人愿意用的管理工具和系统。</p></div>
        <div><h3>快速导航</h3>{navigation.slice(1).map(x => <Link key={x.href} href={x.href}>{x.label}</Link>)}</div>
        <div><h3>联系数程</h3><a href={`tel:${company.phone}`}>业务：{company.phoneDisplay}</a><a href={`tel:${company.technicalPhone}`}>技术与项目：{company.technicalPhoneDisplay}</a><p>{company.address}</p></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} {company.fullName}</span><Link href="/privacy">隐私政策</Link></div>
    </footer>
    <div className="mobile-cta" aria-label="快速联系数程">
      <AnalyticsLink href={`tel:${company.phone}`} event="phone_click"><Phone/>直接电话</AnalyticsLink>
      <AnalyticsLink href="/contact#booking" event="booking_open" className="primary-mobile">预约沟通</AnalyticsLink>
    </div>
  </>;
}
