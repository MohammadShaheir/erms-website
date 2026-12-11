import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { lines, parseSources } from "@/lib/emergency";

export const dynamic = "force-dynamic";

export default async function GuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = await db.safetyGuide.findFirst({ where: { id: Number(id) || 0, published: true } });
  if (!g) notFound();

  const sections: [string, string, string[], string][] = [
    ["✅", "افعل", lines(g.doSteps), "border-r-emerald-500"],
    ["⛔", "لا تفعل", lines(g.dontSteps), "border-r-red-600"],
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-14">
      <Link href="/emergency" className="text-sm font-bold text-navy-600 hover:underline">→ كل الأدلة وأرقام الطوارئ</Link>
      <h1 className="mt-4 mb-3 text-3xl font-extrabold text-navy-900">
        <span className="ml-2">{g.icon}</span>تعمل إيه لو: {g.title}
      </h1>
      {g.summary && <p className="mb-8 text-lg leading-8 text-slate-700">{g.summary}</p>}

      <div className="space-y-6">
        {sections.map(([icon, title, items, border]) =>
          items.length ? (
            <section key={title} className={`card border-r-4 p-6 ${border}`}>
              <h2 className="mb-4 text-xl font-extrabold text-navy-900">{icon} {title}</h2>
              <ol className="list-decimal space-y-2 pr-5 leading-8 text-slate-700">
                {items.map((item, i) => <li key={i}>{item}</li>)}
              </ol>
            </section>
          ) : null
        )}
        {g.callWhen && (
          <section className="card border-r-4 border-r-accent bg-amber-50 p-6">
            <h2 className="mb-3 text-xl font-extrabold text-navy-900">📞 متى تتصل بالطوارئ</h2>
            <p className="leading-8 text-slate-700">{g.callWhen}</p>
            <Link href="/emergency" className="mt-3 inline-block font-bold text-red-700 hover:underline">أرقام الطوارئ ←</Link>
          </section>
        )}
      </div>

      {parseSources(g.sources).length > 0 && (
        <section className="mt-10">
          <h2 className="mb-2 font-extrabold text-navy-900">المصادر</h2>
          <ul className="list-disc space-y-1 pr-5 text-sm">
            {parseSources(g.sources).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:underline">{s.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-6 space-y-1 text-sm text-slate-500">
        {g.reviewedBy && <p className="font-bold text-slate-600">راجعه: {g.reviewedBy}</p>}
        <p>الدليل ده للتوعية ومش بديل عن دورة إسعافات أولية معتمدة. في أي خطر على الحياة اتصل بالطوارئ الأول.</p>
      </div>
    </article>
  );
}
