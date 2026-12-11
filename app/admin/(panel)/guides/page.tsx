import Link from "next/link";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteGuide } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminGuidesPage() {
  const guides = await db.safetyGuide.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy-900">أدلة السلامة (تعمل إيه لو)</h1>
        <Link href="/admin/guides/new" className="btn-primary text-sm">+ دليل جديد</Link>
      </div>
      <p className="mb-6 text-sm text-slate-500">أرقام الطوارئ نفسها بتتعدل من إعدادات الموقع.</p>
      <div className="card divide-y divide-slate-100">
        {guides.length === 0 && <p className="p-6 text-slate-500">لا توجد أدلة.</p>}
        {guides.map((g) => (
          <div key={g.id} className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">{g.icon}</div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-extrabold text-navy-900">{g.title}</div>
              <div className="text-xs text-slate-400">
                ترتيب {g.order}
                {!g.published && <span className="mr-2 rounded bg-slate-200 px-2 py-0.5 font-bold">مسودة</span>}
                {!g.reviewedBy && <span className="mr-2 rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-800">لم يراجعه مختص من الجمعية بعد</span>}
              </div>
            </div>
            <Link href={`/admin/guides/${g.id}`} className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-800 hover:bg-navy-100">
              تعديل
            </Link>
            <DeleteButton action={deleteGuide.bind(null, g.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
