import { AnalyticsLink } from "./analytics-link";
import { Arrow } from "./icons";

export function ContactCta({ label = "预约沟通" }: { label?: string }) {
  return <AnalyticsLink className="button" href="/contact#booking" event="booking_open">{label}<Arrow/></AnalyticsLink>;
}
