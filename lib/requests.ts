"use server";

import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export type RequestState = { ok: boolean; error?: string } | null;

const KINDS = ["consultation", "course", "membership", "volunteer"] as const;

/**
 * Stores a visitor request (consultation, course registration, membership…)
 * as a message in the admin inbox, tagged with its kind.
 */
export async function submitRequest(_prev: RequestState, formData: FormData): Promise<RequestState> {
  const text = (k: string, max = 300) => String(formData.get(k) ?? "").trim().slice(0, max);
  const kind = text("kind");
  const name = text("name");
  const email = text("email");
  const phone = text("phone");
  const organization = text("organization");
  const subject = text("subject");
  const message = text("message", 5000);

  if (!KINDS.includes(kind as (typeof KINDS)[number])) return { ok: false, error: "نوع الطلب غير معروف" };
  if (!name || !email) return { ok: false, error: "يرجى كتابة الاسم والبريد الإلكتروني" };
  if (kind === "membership" && (await getSettings()).membershipOnline === "off")
    return { ok: false, error: "استقبال طلبات العضوية أونلاين متوقف حاليًا. تواصل معنا من صفحة اتصل بنا." };
  // Follow-up in Egypt is mostly by phone, so consultations and memberships require it.
  const phoneRequired = kind === "consultation" || kind === "membership" || text("requirePhone") === "1";
  if (phoneRequired && phone.replace(/\D/g, "").length < 8) return { ok: false, error: "يرجى كتابة رقم موبايل صحيح" };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "البريد الإلكتروني غير صحيح" };

  const body = [organization && `الجهة: ${organization}`, message].filter(Boolean).join("\n\n") || "—";
  await db.contactMessage.create({
    data: { kind, name, email, phone: phone || null, subject: subject || null, message: body },
  });
  return { ok: true };
}
