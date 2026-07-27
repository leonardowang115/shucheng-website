import { z } from "zod";

export const bookingSchema = z.object({
  durationMinutes: z.union([z.literal(15), z.literal(30)]),
  slotStart: z.string().datetime({ offset: true }),
  name: z.string().trim().min(1, "请填写称呼").max(50),
  phone: z.string().trim().regex(/^1[3-9]\d{9}$/, "请填写有效的中国大陆手机号"),
  email: z.email("请填写有效邮箱"),
  company: z.string().trim().max(100).optional().default(""),
  consent: z.literal(true, { error: "请阅读并同意隐私政策" }),
  turnstileToken: z.string().min(1, "请完成人机验证"),
});
export type BookingInput = z.infer<typeof bookingSchema>;
