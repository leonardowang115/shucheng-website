"use client";

import { useEffect, useState, type ReactNode } from "react";

type ResponsiveDisclosureProps = {
  children: ReactNode;
  className: string;
  mobileOpen?: boolean;
  openLabel?: string;
  closeLabel?: string;
};

export function ResponsiveDisclosure({
  children,
  className,
  mobileOpen = false,
  openLabel = "查看完整项目内容",
  closeLabel = "收起项目内容",
}: ResponsiveDisclosureProps) {
  const [open, setOpen] = useState(mobileOpen);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 600px)");
    const syncWithViewport = () => setOpen(media.matches ? mobileOpen : true);
    syncWithViewport();
    media.addEventListener("change", syncWithViewport);
    return () => media.removeEventListener("change", syncWithViewport);
  }, [mobileOpen]);

  return (
    <details
      className={className}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        <span className="disclosure-open-label">{openLabel}</span>
        <span className="disclosure-close-label">{closeLabel}</span>
        <i aria-hidden="true">＋</i>
      </summary>
      {children}
    </details>
  );
}
