import type { Album } from "@prisma/client";

export default function AlbumForm({ action, item }: { action: (formData: FormData) => Promise<void>; item?: Album }) {
  return (
    <form action={action} className="max-w-3xl space-y-5">
      <div>
        <label className="label">اسم النشاط *</label>
        <input name="title" required defaultValue={item?.title} className="input" placeholder="تجربة إخلاء بمدرسة ..." />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label">التاريخ</label>
          <input name="date" defaultValue={item?.date} className="input" placeholder="مثال: مارس 2019" />
        </div>
        <div>
          <label className="label">المكان</label>
          <input name="location" defaultValue={item?.location} className="input" />
        </div>
        <div>
          <label className="label">الترتيب</label>
          <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" />
        </div>
      </div>
      <div>
        <label className="label">وصف قصير (عدد المشاركين، اللي اتعمل…)</label>
        <textarea name="description" rows={3} defaultValue={item?.description} className="input" />
      </div>
      <div>
        <label className="label">{item ? "إضافة صور" : "الصور"} (تقدر تختار كذا صورة مرة واحدة، بشرط إن مجموع حجمهم أقل من 4 ميجا. لو أكتر، ارفعهم على كذا مرة)</label>
        <input name="photos" type="file" accept="image/*" multiple className="input" />
      </div>
      <label className="flex items-center gap-2 font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" />
        منشور على الموقع
      </label>
      <button className="btn-primary">{item ? "حفظ" : "إضافة الألبوم"}</button>
    </form>
  );
}
