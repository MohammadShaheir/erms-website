import Link from "next/link";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { parseEmergencyNumbers, parseSources } from "@/lib/emergency";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export const metadata = { title: "الطوارئ وأدلة السلامة" };

export default async function EmergencyPage() {
  const [settings, guides] = await Promise.all([
    getSettings(),
    // Numbers must show even if the guides table isn't there yet (before `prisma db push`).
    db.safetyGuide
      .findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { id: "asc" }] })
      .catch(() => []),
  ]);
  const numbers = parseEmergencyNumbers(settings.emergencyNumbers);

  return (
    <div>
      <PageHeader title="الطوارئ وأدلة السلامة" subtitle="أرقام الطوارئ في مصر، وتعمل إيه لو حصل موقف خطر" />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-2xl font-extrabold text-navy-900">أرقام الطوارئ</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map((n) => (
            <a
              key={n.name}
              href={`tel:${n.number}`}
              className="card flex items-center justify-between gap-3 border-r-4 border-r-red-600 p-5 transition hover:shadow-lg"
            >
              <span className="font-extrabold text-navy-900">{n.name}</span>
              <span dir="ltr" className="text-3xl font-extrabold text-red-600">{n.number}</span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">اضغط على الرقم للاتصال مباشرة من الموبايل.</p>
        {parseSources(settings.emergencySources ?? "").map((s) => (
          <p key={s.url} className="mt-1 text-sm text-slate-500">
            المصدر:{" "}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:underline">{s.title}</a>
          </p>
        ))}
      </section>

      {guides.length > 0 && (
        <section className="bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-2 text-2xl font-extrabold text-navy-900">تعمل إيه لو…؟</h2>
            <p className="mb-8 text-slate-600">خطوات سريعة وواضحة للتصرف الصحيح في أول دقايق.</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g, i) => (
                <Reveal key={g.id} delay={(i % 3) * 100}>
                  <Link href={`/emergency/${g.id}`} className="card block h-full p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-3 text-4xl">{g.icon}</div>
                    <h3 className="mb-2 text-xl font-extrabold text-navy-900">{g.title}</h3>
                    <p className="text-sm leading-7 text-slate-600">{g.summary}</p>
                    <span className="mt-4 inline-block text-sm font-bold text-navy-600">اقرأ الخطوات ←</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 pt-10">
        <Link href="/safety-checklist" className="card flex flex-wrap items-center justify-between gap-4 border-r-4 border-r-accent p-6 transition hover:shadow-lg">
          <div>
            <h2 className="text-xl font-extrabold text-navy-900">✅ قائمة فحص أمان البيت</h2>
            <p className="mt-1 text-sm text-slate-600">الغاز، الكهربا، الحريق، وطريق الخروج. اطبعها وامشي عليها مع أسرتك.</p>
          </div>
          <span className="font-bold text-navy-600">افتح القائمة ←</span>
        </Link>
      </section>

      <p className="mx-auto max-w-4xl px-4 py-8 text-center text-sm text-slate-500">
        الأدلة دي للتوعية ومش بديل عن دورة إسعافات أولية معتمدة. في أي خطر على الحياة اتصل بالطوارئ الأول.
      </p>
    </div>
  );
}
