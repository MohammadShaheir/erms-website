import type { Course } from "@prisma/client";

export default function CourseForm({
  action,
  item,
}: {
  action: (formData: FormData) => Promise<void>;
  item?: Course;
}) {
  return (
    <form action={action} className="max-w-3xl space-y-5">
      <div>
        <label className="label">اسم الدورة *</label>
        <input name="title" required defaultValue={item?.title} className="input" />
      </div>
      <div>
        <label className="label">الوصف</label>
        <textarea name="description" rows={5} defaultValue={item?.description} className="input" />
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="label">التصنيف</label>
          <input name="category" defaultValue={item?.category ?? "عام"} className="input" placeholder="السلامة / البيئة / إدارة..." />
        </div>
        <div>
          <label className="label">المدة</label>
          <input name="duration" defaultValue={item?.duration ?? ""} className="input" placeholder="مثال: 3 أيام" />
        </div>
        <div>
          <label className="label">الترتيب</label>
          <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" />
        </div>
      </div>
      <fieldset className="space-y-4 rounded-xl border border-slate-200 p-4">
        <legend className="px-2 font-extrabold text-navy-900">تفاصيل الدورة (بتظهر في صفحة الدورة لما تتملى بس)</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">الموعد القادم (كما يظهر للزائر)</label>
            <input name="nextDate" defaultValue={item?.nextDate} className="input" placeholder="مثال: 15–17 يناير 2027" />
          </div>
          <div>
            <label className="label">تاريخ بداية الدورة</label>
            <input
              name="startsOn"
              type="date"
              defaultValue={item?.startsOn ? item.startsOn.toISOString().slice(0, 10) : ""}
              className="input"
              dir="ltr"
            />
            <p className="mt-1 text-xs text-slate-500">بعد التاريخ ده الموعد بيختفي من الموقع والتسجيل بيتقفل تلقائيًا، لحد ما تحدد موعد جديد.</p>
          </div>
          <div>
            <label className="label">المكان</label>
            <input name="location" defaultValue={item?.location} className="input" />
          </div>
          <div>
            <label className="label">الفئة المستهدفة</label>
            <input name="audience" defaultValue={item?.audience} className="input" />
          </div>
          <div>
            <label className="label">المحاضر</label>
            <input name="instructor" defaultValue={item?.instructor} className="input" />
          </div>
          <div>
            <label className="label">الرسوم</label>
            <input name="fees" defaultValue={item?.fees} className="input" />
          </div>
          <div>
            <label className="label">نوع الشهادة</label>
            <input name="certificate" defaultValue={item?.certificate} className="input" placeholder="مثال: شهادة حضور من الجمعية" />
            <p className="mt-1 text-xs font-bold text-amber-700">لا تكتب «معتمدة» إلا مع ذكر جهة الاعتماد.</p>
          </div>
        </div>
        <div>
          <label className="label">محاور الدورة (كل محور في سطر)</label>
          <textarea name="topics" rows={5} defaultValue={item?.topics} className="input" />
        </div>
        <div>
          <label className="label">المراجع الفنية (كل مرجع في سطر، ولو له رابط: اسم المرجع|الرابط)</label>
          <textarea name="references" rows={3} dir="auto" defaultValue={item?.references} className="input" />
        </div>
        <label className="flex items-center gap-2 font-bold text-slate-700">
          <input type="checkbox" name="registrationOpen" defaultChecked={item?.registrationOpen ?? false} className="h-4 w-4" />
          التسجيل مفتوح (يظهر نموذج تسجيل في صفحة الدورة، والطلبات بتوصل في الرسائل)
        </label>
      </fieldset>
      <div>
        <label className="label">الصورة {item?.image && "(اترك الحقل فارغًا للإبقاء على الحالية)"}</label>
        {item?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt="" className="mb-2 h-28 rounded-lg object-cover" />
        )}
        <input name="image" type="file" accept="image/*" className="input" />
      </div>
      <label className="flex items-center gap-2 font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" />
        منشورة على الموقع
      </label>
      <button className="btn-primary">{item ? "حفظ التعديلات" : "إضافة الدورة"}</button>
    </form>
  );
}
