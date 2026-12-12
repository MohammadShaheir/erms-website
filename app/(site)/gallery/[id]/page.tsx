import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const album = await db.album.findFirst({
    where: { id: Number(id) || 0, published: true },
    include: { photos: { orderBy: { order: "asc" } } },
  });
  if (!album || !album.photos.length) notFound();
  return (
    <article className="mx-auto max-w-6xl px-4 py-14">
      <Link href="/gallery" className="text-sm font-bold text-navy-600 hover:underline">→ كل الألبومات</Link>
      <h1 className="mt-4 mb-2 text-3xl font-extrabold text-navy-900">{album.title}</h1>
      <div className="mb-4 text-slate-500">{[album.date, album.location].filter(Boolean).join(" · ")}</div>
      {album.description && <p className="prose-ar mb-8 text-slate-700">{album.description}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {album.photos.map((p) => (
          <figure key={p.id} className="card overflow-hidden">
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.caption || album.title} loading="lazy" className="h-60 w-full object-cover" />
            </a>
            {p.caption && <figcaption className="p-3 text-sm text-slate-600">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </article>
  );
}
