import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";
export const metadata = { title: "معرض الأنشطة" };

export default async function GalleryPage() {
  const albums = await db.album.findMany({
    where: { published: true, photos: { some: {} } },
    orderBy: [{ order: "asc" }, { id: "desc" }],
    include: { photos: { orderBy: { order: "asc" }, take: 1 }, _count: { select: { photos: true } } },
  });
  if (!albums.length) notFound();
  return (
    <>
      <PageHeader title="معرض الأنشطة" subtitle="صور من أنشطة الجمعية وفعالياتها" />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((a) => (
          <Link key={a.id} href={`/gallery/${a.id}`} className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.photos[0].url} alt={a.title} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h2 className="mb-1 text-lg font-extrabold text-navy-900">{a.title}</h2>
              <div className="text-sm text-slate-500">{[a.date, a.location, `${a._count.photos} صورة`].filter(Boolean).join(" · ")}</div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
