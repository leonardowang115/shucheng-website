import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { company } from "@/content/site";
import "./globals.css";
import "./mobile-acquisition.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.shucheng-info.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "数程｜企业业务流程、管理工具与系统定制", template: "%s｜数程" },
  description: "数程帮助企业解决订单、库存、发货、运输、报表和系统协同中的实际问题，根据真实业务定制管理工具和系统。",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "zh_CN", siteName: "数程", title: "数程｜企业业务流程、管理工具与系统定制", description: "根据真实业务定制管理工具和系统，让复杂业务清晰、准确、可控。", url: siteUrl, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "数程｜企业业务流程、管理工具与系统定制" }] },
};

const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: company.fullName, alternateName: company.brand, url: siteUrl, telephone: company.phone, email: company.email, address: { "@type": "PostalAddress", streetAddress: company.address, addressRegion: "江苏省", addressLocality: "常州市", addressCountry: "CN" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" suppressHydrationWarning><body><a className="skip-link" href="#main">跳到主要内容</a><Header/><main id="main">{children}</main><Footer/><Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /></body></html>;
}
