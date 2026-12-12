"use client";

import { useActionState } from "react";
import { submitRequest } from "@/lib/requests";

/** Visitor request form; submissions land in the admin inbox tagged with `kind`. */
export default function RequestForm({
  kind,
  subject,
  subjectOptions,
  subjectLabel = "الخدمة المطلوبة",
  showOrganization = false,
  messageLabel = "تفاصيل إضافية",
  submitLabel = "إرسال الطلب",
}: {
  kind: "consultation" | "course" | "membership" | "volunteer";
  subject?: string;
  subjectOptions?: string[];
  subjectLabel?: string;
  showOrganization?: boolean;
  messageLabel?: string;
  submitLabel?: string;
}) {
  const [state, action, pending] = useActionState(submitRequest, null);

  if (state?.ok) {
    return (
      <div className="rounded-xl bg-green-50 p-8 text-center">
        <div className="mb-2 text-4xl">✅</div>
        <h3 className="mb-1 text-xl font-extrabold text-green-800">تم إرسال طلبك بنجاح</h3>
        <p className="text-green-700">هنتواصل معاك في أقرب وقت.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="kind" value={kind} />
      {subject && <input type="hidden" name="subject" value={subject} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label">الاسم *</label>
          <input name="name" required className="input" />
        </div>
        <div>
          <label className="label">البريد الإلكتروني *</label>
          <input name="email" type="email" required className="input" dir="ltr" placeholder="example@mail.com" />
        </div>
        <div>
          <label className="label">رقم الموبايل</label>
          <input name="phone" className="input" dir="ltr" placeholder="01xxxxxxxxx" />
        </div>
        {showOrganization && (
          <div>
            <label className="label">الجهة (شركة / مدرسة / مؤسسة)</label>
            <input name="organization" className="input" />
          </div>
        )}
        {subjectOptions && subjectOptions.length > 0 && (
          <div>
            <label className="label">{subjectLabel}</label>
            <select name="subject" className="input">
              {subjectOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        )}
      </div>
      <div>
        <label className="label">{messageLabel}</label>
        <textarea name="message" rows={4} className="input" />
      </div>
      {state?.error && <div className="rounded-lg bg-red-50 px-4 py-3 font-bold text-red-700">{state.error}</div>}
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-50">
        {pending ? "جارٍ الإرسال..." : submitLabel}
      </button>
    </form>
  );
}
