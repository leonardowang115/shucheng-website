import "server-only";

const requiredBookingEnvironment = [
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY",
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "RESEND_API_KEY",
  "RESEND_FROM_EMAIL",
  "INTERNAL_NOTIFICATION_EMAIL",
] as const;

export function isBookingServiceConfigured() {
  return requiredBookingEnvironment.every((name) => process.env[name]?.trim());
}
