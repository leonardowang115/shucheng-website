"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & { event?: string; eventData?: Record<string, string | number | boolean> };

export function AnalyticsLink({ event, eventData, onClick, ...props }: Props) {
  return <Link {...props} onClick={(e) => { if (event) track(event, eventData); onClick?.(e); }} />;
}
