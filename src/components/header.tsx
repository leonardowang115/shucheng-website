"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { company, navigation } from "@/content/site";
import { AnalyticsLink } from "./analytics-link";
import { Phone } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 900px)");
    const closeAtDesktopWidth = (event: MediaQueryListEvent) => {
      if (!event.matches) setOpen(false);
    };
    mobileViewport.addEventListener("change", closeAtDesktopWidth);
    return () => mobileViewport.removeEventListener("change", closeAtDesktopWidth);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const backgroundRegions = [...document.querySelectorAll<HTMLElement>("main, footer, .mobile-cta")];
    const previousInert = backgroundRegions.map((element) => element.inert);
    document.body.style.overflow = "hidden";
    backgroundRegions.forEach((element) => { element.inert = true; });
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      backgroundRegions.forEach((element, index) => { element.inert = previousInert[index]; });
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function closeMenu({ restoreFocus = false } = {}) {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }

  return <header className="site-header">
    <div className="shell nav-row">
      <Link href="/" className="logo header-logo" aria-label="数程首页">
        <Image
          alt=""
          className="header-brand-mark"
          height={460}
          src="/images/shucheng-mark.png"
          width={192}
        />
        <span className="header-logo-legacy" aria-hidden="true">数</span>
        <b className="header-brand-name"><i aria-hidden="true">数</i>程</b>
      </Link>
      <nav className="desktop-nav" aria-label="主导航">
        {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="nav-actions">
        <AnalyticsLink href={`tel:${company.phone}`} event="phone_click" className="phone-link">业务沟通<br/><strong>{company.phoneDisplay}</strong></AnalyticsLink>
        <AnalyticsLink href="/contact#booking" event="booking_open" className="button button-small">预约通话</AnalyticsLink>
      </div>
      <div className="mobile-header-actions">
        <AnalyticsLink
          href={`tel:${company.phone}`}
          event="phone_click"
          className="mobile-phone-button"
          aria-label="直接拨打业务电话"
        ><Phone/></AnalyticsLink>
        <button
          ref={menuButtonRef}
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-navigation-dialog"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          onClick={() => open ? closeMenu({ restoreFocus: true }) : setOpen(true)}
        ><i/><i/><i/></button>
      </div>
    </div>
    {open && <div className="mobile-nav-layer">
      <button
        className="mobile-nav-backdrop"
        aria-label="点击遮罩关闭菜单"
        tabIndex={-1}
        onClick={() => closeMenu({ restoreFocus: true })}
      />
      <div
        ref={dialogRef}
        id="mobile-navigation-dialog"
        className="mobile-nav-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="网站导航"
      >
        <div className="mobile-nav-heading">
          <strong>浏览数程官网</strong>
          <button ref={closeButtonRef} aria-label="关闭菜单" onClick={() => closeMenu({ restoreFocus: true })}>×</button>
        </div>
        <nav id="mobile-nav" className="mobile-nav" aria-label="移动端导航">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => closeMenu()}>{item.label}</Link>)}
          <Link href="/contact" onClick={() => closeMenu()}>联系与预约</Link>
        </nav>
        <Link className="mobile-privacy-link" href="/privacy" onClick={() => closeMenu()}>隐私政策</Link>
        <AnalyticsLink className="mobile-nav-call" href={`tel:${company.phone}`} event="phone_click">
          <Phone/><span>直接电话沟通<strong>{company.phoneDisplay}</strong></span>
        </AnalyticsLink>
      </div>
    </div>}
  </header>;
}
