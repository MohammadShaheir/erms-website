import { db } from "@/lib/db";

/** Partner logos strip; renders nothing until partners are added in the admin. */
export default async function Partners({ className = "" }: { className?: string }) {
  const partners = await db.partner
    .findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { id: "asc" }] })
    .catch(() => []);
  if (!partners.length) return null;
  return (
    <section className={`py-12 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-2xl font-extrabold text-navy-900">الشركاء والجهات المتعاونة</h2>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {partners.map((p) => {
            const body = (
              <>
                {p.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logo} alt="" className="h-16 w-16 object-contain" />
                )}
                <span className="text-sm font-bold text-navy-900">{p.name}</span>
              </>
            );
            return p.url ? (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="card flex w-44 flex-col items-center gap-2 p-4 text-center transition hover:shadow-lg">{body}</a>
            ) : (
              <div key={p.id} className="card flex w-44 flex-col items-center gap-2 p-4 text-center">{body}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
