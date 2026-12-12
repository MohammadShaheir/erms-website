import Link from "next/link";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteService } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await db.service.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy-900">الخدمات والاستشارات</h1>
        <Link href="/admin/services/new" className="btn-primary text-sm">+ خدمة جديدة</Link>
      </div>
      <p className="mb-6 text-sm text-slate-500">
        صفحة &quot;الخدمات&quot; ورابطها في القائمة بيظهروا للزوار أول ما تضيف خدمة منشورة. طلبات الاستشارة بتوصل في الرسائل.
      </p>
      <div className="card divide-y divide-slate-100">
        {services.length === 0 && <p className="p-6 text-slate-500">لا توجد خدمات بعد.</p>}
        {services.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">{s.icon}</div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-extrabold text-navy-900">{s.title}</div>
              {!s.published && <span className="rounded bg-slate-200 px-2 py-0.5 text-xs font-bold">مسودة</span>}
            </div>
            <Link href={`/admin/services/${s.id}`} className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-800 hover:bg-navy-100">تعديل</Link>
            <DeleteButton action={deleteService.bind(null, s.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
