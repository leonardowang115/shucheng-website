import type { ReactNode, SVGProps } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function Phone(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M8.2 3.8 10 8.2 7.7 9.8c1.2 2.6 3.3 4.7 5.9 5.9l1.6-2.3 4.4 1.8c.3.1.5.4.4.8l-.6 3.2c-.1.5-.5.8-1 .8C10.5 20 4 13.5 4 5.6c0-.5.3-.9.8-1L8 4c.1 0 .1 0 .2-.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>;
}

export type BusinessIconName =
  | "orders" | "inventory" | "transport" | "reports" | "integration" | "custom"
  | "prototype" | "delivery" | "experience" | "process";

const iconPaths: Record<BusinessIconName, ReactNode> = {
  orders: <><path d="M7 4h10v16H7z"/><path d="M9.5 8h5M9.5 12h5M9.5 16h3"/></>,
  inventory: <><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="M4 8v8l8 4 8-4V8M12 12v8"/></>,
  transport: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.5"/><circle cx="18" cy="18" r="1.5"/></>,
  reports: <><path d="M5 20V10M12 20V4M19 20v-7"/><path d="M3 20h18"/></>,
  integration: <><path d="M8 7h8a4 4 0 0 1 4 4v1M16 17H8a4 4 0 0 1-4-4v-1"/><path d="m17 9 3 3 3-3M7 15l-3-3-3 3"/></>,
  custom: <><path d="M4 7h16M7 4v6M4 17h16M16 14v6"/><circle cx="7" cy="7" r="2"/><circle cx="16" cy="17" r="2"/></>,
  prototype: <><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h5M8 16h7"/></>,
  delivery: <><path d="M4 12h12M12 7l5 5-5 5"/><path d="M4 6v12"/></>,
  experience: <><path d="M6 20V6h12v14M9 6V3h6v3"/><path d="M9 11h6M9 15h6"/></>,
  process: <><circle cx="5" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 12h10M14 9l3 3-3 3"/></>,
};

export function BusinessIcon({ name, className = "" }: { name: BusinessIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {iconPaths[name]}
      </g>
    </svg>
  );
}
