import Link from "next/link";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import AlbumForm from "./AlbumForm";
import { createAlbum, deleteAlbum } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const albums = await db.album.findMany({
    orderBy: [{ order: "asc" }, { id: "desc" }],
    include: { _count: { select: { photos: true } } },
  });
  return (
    <div>
      <h1 className="mb-2 text-2xl font-extrabold text-navy-900">معرض الأنشطة</h1>
      <p className="mb-6 text-sm text-slate-500">صفحة &quot;معرض الصور&quot; ورابطها بيظهروا للزوار أول ما يبقى فيه ألبوم منشور فيه صور.</p>
      <div className="card mb-8 divide-y divide-slate-100">
        {albums.length === 0 && <p className="p-6 text-slate-500">لا توجد ألبومات بعد.</p>}
        {albums.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-4">
            <div className="min-w-0 flex-1">
              <div className="truncate font-extrabold text-navy-900">{a.title}</div>
              <div className="text-xs text-slate-400">
                {[a.date, a.location, `${a._count.photos} صورة`].filter(Boolean).join(" · ")}
                {!a.published && <span className="mr-2 rounded bg-slate-200 px-2 py-0.5 font-bold">مسودة</span>}
              </div>
            </div>
            <Link href={`/admin/gallery/${a.id}`} className="rounded-lg bg-navy-50 px-3 py-1.5 text-sm font-bold text-navy-800 hover:bg-navy-100">تعديل والصور</Link>
            <DeleteButton action={deleteAlbum.bind(null, a.id)} />
          </div>
        ))}
      </div>
      <h2 className="mb-4 text-xl font-extrabold text-navy-900">ألبوم جديد</h2>
      <AlbumForm action={createAlbum} />
    </div>
  );
}
