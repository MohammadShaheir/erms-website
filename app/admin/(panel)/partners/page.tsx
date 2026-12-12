import type { Partner } from "@prisma/client";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import { createPartner, updatePartner, deletePartner } from "./actions";

export const dynamic = "force-dynamic";

function PartnerFields({ item }: { item?: Partner }) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_7rem]">
        <input name="name" required defaultValue={item?.name} className="input" placeholder="اسم الجهة" />
        <input name="url" defaultValue={item?.url} className="input" dir="ltr" placeholder="https://..." />
        <input name="order" type="number" defaultValue={item?.order ?? 0} className="input" title="الترتيب" />
      </div>
      <div className="flex items-center gap-3">
        {item?.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.logo} alt="" className="h-12 w-12 rounded object-contain" />
        )}
        <input name="logo" type="file" accept="image/*" className="input" />
      </div>
      <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
        <input type="checkbox" name="published" defaultChecked={item ? item.published : true} className="h-4 w-4" /> منشور
      </label>
    </>
  );
}

export default async function AdminPartnersPage() {
  const partners = await db.partner.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });
  return (
    <div className="max-w-3xl">
      <h1 className="mb-2 text-2xl font-extrabold text-navy-900">الشركاء والجهات المتعاونة</h1>
      <p className="mb-6 text-sm text-slate-500">ضيف بس الجهات اللي الجمعية اتعاونت معاها فعلًا. قسم الشركاء بيظهر في الرئيسية و&quot;من نحن&quot; أول ما يبقى فيه جهة منشورة.</p>
      <div className="space-y-4">
        {partners.map((p) => (
          <div key={p.id} className="card space-y-3 p-4">
            <form action={updatePartner.bind(null, p.id)} className="space-y-3">
              <PartnerFields item={p} />
              <button className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-800">حفظ</button>
            </form>
            <DeleteButton action={deletePartner.bind(null, p.id)} />
          </div>
        ))}
      </div>
      <h2 className="mt-8 mb-3 text-xl font-extrabold text-navy-900">جهة جديدة</h2>
      <form action={createPartner} className="card space-y-3 p-4">
        <PartnerFields />
        <button className="btn-primary text-sm">إضافة</button>
      </form>
    </div>
  );
}
