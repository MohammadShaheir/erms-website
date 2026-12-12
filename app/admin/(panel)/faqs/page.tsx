import type { Faq } from "@prisma/client";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import { createFaq, updateFaq, deleteFaq } from "./actions";

export const dynamic = "force-dynamic";

function FaqFields({ item }: { item?: Faq }) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[1fr_7rem]">
        <input name="question" required defaultValue={item?.question} className="input" placeholder="السؤال" />
        <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" title="الترتيب" />
      </div>
      <textarea name="answer" required rows={3} defaultValue={item?.answer} className="input" placeholder="الإجابة" />
      <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" /> منشور
      </label>
    </>
  );
}

export default async function AdminFaqsPage() {
  const faqs = await db.faq.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });
  return (
    <div className="max-w-3xl">
      <h1 className="mb-2 text-2xl font-extrabold text-navy-900">الأسئلة الشائعة</h1>
      <p className="mb-6 text-sm text-slate-500">صفحة الأسئلة الشائعة ورابطها في الفوتر بيظهروا أول ما يبقى فيه سؤال منشور.</p>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.id} className="card space-y-3 p-4">
            <form action={updateFaq.bind(null, f.id)} className="space-y-3">
              <FaqFields item={f} />
              <button className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-800">حفظ</button>
            </form>
            <DeleteButton action={deleteFaq.bind(null, f.id)} />
          </div>
        ))}
      </div>
      <h2 className="mt-8 mb-3 text-xl font-extrabold text-navy-900">سؤال جديد</h2>
      <form action={createFaq} className="card space-y-3 p-4">
        <FaqFields />
        <button className="btn-primary text-sm">إضافة</button>
      </form>
    </div>
  );
}
