import type { SVGProps } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function Phone(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M8.2 3.8 10 8.2 7.7 9.8c1.2 2.6 3.3 4.7 5.9 5.9l1.6-2.3 4.4 1.8c.3.1.5.4.4.8l-.6 3.2c-.1.5-.5.8-1 .8C10.5 20 4 13.5 4 5.6c0-.5.3-.9.8-1L8 4c.1 0 .1 0 .2-.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>;
}
