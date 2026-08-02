"use client";

import { useEffect, useState, type ReactNode } from "react";

type ResponsiveDisclosureProps = {
  children: ReactNode;
  className: string;
  mobileOpen?: boolean;
};

export function ResponsiveDisclosure({
  children,
  className,
  mobileOpen = false,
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
        <span className="disclosure-open-label">查看完整项目内容</span>
        <span className="disclosure-close-label">收起项目内容</span>
        <i aria-hidden="true">＋</i>
      </summary>
      {children}
    </details>
  );
}
