import type { Service } from "@prisma/client";

export default function ServiceForm({ action, item }: { action: (formData: FormData) => Promise<void>; item?: Service }) {
  return (
    <form action={action} className="max-w-3xl space-y-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem_8rem]">
        <div>
          <label className="label">اسم الخدمة *</label>
          <input name="title" required defaultValue={item?.title} className="input" placeholder="تقييم المخاطر للمنشآت" />
        </div>
        <div>
          <label className="label">أيقونة</label>
          <input name="icon" defaultValue={item?.icon ?? "🛡️"} className="input text-center" />
        </div>
        <div>
          <label className="label">الترتيب</label>
          <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" />
        </div>
      </div>
      <div>
        <label className="label">الوصف (إيه اللي بتقدمه الجمعية، والمنهجية، واللي العميل بياخده في الآخر)</label>
        <textarea name="description" rows={6} defaultValue={item?.description} className="input" />
      </div>
      <label className="flex items-center gap-2 font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" />
        منشورة على الموقع
      </label>
      <button className="btn-primary">{item ? "حفظ التعديلات" : "إضافة الخدمة"}</button>
    </form>
  );
}
