import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import AlbumForm from "../AlbumForm";
import { updateAlbum, updatePhotoCaption, deletePhoto } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditAlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const album = await db.album.findUnique({
    where: { id: Number(id) || 0 },
    include: { photos: { orderBy: { order: "asc" } } },
  });
  if (!album) notFound();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-navy-900">ألبوم: {album.title}</h1>
      <AlbumForm action={updateAlbum.bind(null, album.id)} item={album} />
      <h2 className="mt-10 mb-4 text-xl font-extrabold text-navy-900">الصور ({album.photos.length})</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {album.photos.map((p) => (
          <div key={p.id} className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.url} alt={p.caption} className="h-40 w-full object-cover" />
            <div className="space-y-2 p-3">
              <form action={updatePhotoCaption.bind(null, p.id)} className="flex gap-2">
                <input name="caption" defaultValue={p.caption} className="input text-sm" placeholder="تعليق على الصورة" />
                <button className="rounded-lg bg-navy-50 px-3 text-sm font-bold text-navy-800">حفظ</button>
              </form>
              <DeleteButton action={deletePhoto.bind(null, p.id)} label="حذف الصورة" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
