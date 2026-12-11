import type { SafetyGuide } from "@prisma/client";

export default function GuideForm({
  action,
  item,
}: {
  action: (formData: FormData) => Promise<void>;
  item?: SafetyGuide;
}) {
  return (
    <form action={action} className="max-w-3xl space-y-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem_8rem]">
        <div>
          <label className="label">العنوان * (يظهر بعد &quot;تعمل إيه لو:&quot;)</label>
          <input name="title" required defaultValue={item?.title} className="input" placeholder="حريق في البيت" />
        </div>
        <div>
          <label className="label">أيقونة</label>
          <input name="icon" defaultValue={item?.icon ?? "⚠️"} className="input text-center" />
        </div>
        <div>
          <label className="label">الترتيب</label>
          <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" />
        </div>
      </div>
      <div>
        <label className="label">ملخص قصير</label>
        <textarea name="summary" rows={2} defaultValue={item?.summary} className="input" />
      </div>
      <div>
        <label className="label">افعل (كل خطوة في سطر)</label>
        <textarea name="doSteps" rows={8} defaultValue={item?.doSteps} className="input" />
      </div>
      <div>
        <label className="label">لا تفعل (كل نقطة في سطر)</label>
        <textarea name="dontSteps" rows={5} defaultValue={item?.dontSteps} className="input" />
      </div>
      <div>
        <label className="label">متى تتصل بالطوارئ</label>
        <textarea name="callWhen" rows={3} defaultValue={item?.callWhen} className="input" />
      </div>
      <div>
        <label className="label">المصادر (كل مصدر في سطر بالشكل: اسم المصدر|الرابط)</label>
        <textarea name="sources" rows={3} dir="auto" defaultValue={item?.sources} className="input" />
      </div>
      <div>
        <label className="label">راجعه (اختياري): اسم المختص من الجمعية والتاريخ، مثال: م. فلان الفلاني — ديسمبر 2026</label>
        <input name="reviewedBy" defaultValue={item?.reviewedBy} className="input" />
        <p className="mt-1 text-xs text-slate-500">اكتب هنا اسم عضو مختص (مهندس سلامة أو طبيب) بعد ما يراجع الدليل فعلًا، وهيظهر على الصفحة.</p>
      </div>
      <label className="flex items-center gap-2 font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" />
        منشور على الموقع
      </label>
      <button className="btn-primary">{item ? "حفظ التعديلات" : "إضافة الدليل"}</button>
    </form>
  );
}
