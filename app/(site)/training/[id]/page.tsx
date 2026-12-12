import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { lines } from "@/lib/emergency";
import RequestForm from "@/components/RequestForm";
import { courseSchedule } from "@/lib/courses";

export const dynamic = "force-dynamic";

function reference(line: string) {
  const i = line.lastIndexOf("|");
  const url = i > 0 ? line.slice(i + 1).trim() : "";
  return /^https?:\/\//i.test(url) ? { title: line.slice(0, i).trim(), url } : { title: line, url: "" };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await db.course.findFirst({ where: { id: Number(id) || 0, published: true } });
  if (!c) notFound();

  const schedule = courseSchedule(c);
  // Only the details the society has filled in are shown.
  const facts: [string, string, string | null][] = [
    ["📅", "الموعد", schedule.date],
    ["⏱", "المدة", c.duration],
    ["📍", "المكان", c.location],
    ["👥", "الفئة المستهدفة", c.audience],
    ["🎤", "المحاضر", c.instructor],
    ["💳", "الرسوم", c.fees],
    ["📜", "الشهادة", c.certificate],
  ];
  const topics = lines(c.topics);
  const refs = lines(c.references).map(reference);

  return (
    <article className="mx-auto max-w-4xl px-4 py-14">
      <Link href="/training" className="text-sm font-bold text-navy-600 hover:underline">→ كل الدورات</Link>
      <span className="mr-3 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent-dark">{c.category}</span>
      <h1 className="mt-4 mb-4 text-3xl font-extrabold text-navy-900">{c.title}</h1>
      {c.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.image} alt={c.title} className="mb-6 max-h-80 w-full rounded-xl object-cover" />
      )}
      {c.description && <p className="prose-ar mb-8 text-lg text-slate-700">{c.description}</p>}

      {facts.some(([, , v]) => v) && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {facts.map(([icon, label, value]) =>
            value ? (
              <div key={label} className="card p-4">
                <div className="text-sm font-bold text-slate-500">{icon} {label}</div>
                <div className="mt-1 font-extrabold text-navy-900">{value}</div>
              </div>
            ) : null
          )}
        </div>
      )}

      {topics.length > 0 && (
        <section className="card mb-8 p-6">
          <h2 className="mb-4 text-xl font-extrabold text-navy-900">محاور الدورة</h2>
          <ul className="list-disc space-y-2 pr-5 leading-8 text-slate-700">
            {topics.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </section>
      )}

      {refs.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-2 font-extrabold text-navy-900">المراجع الفنية</h2>
          <ul className="list-disc space-y-1 pr-5 text-sm text-slate-700">
            {refs.map((r, i) => (
              <li key={i}>
                {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:underline">{r.title}</a> : r.title}
              </li>
            ))}
          </ul>
        </section>
      )}

      {schedule.open ? (
        <section className="card p-8">
          <h2 className="mb-6 text-2xl font-extrabold text-navy-900">سجّل في الدورة</h2>
          <RequestForm kind="course" subject={c.title} showOrganization messageLabel="ملاحظات (اختياري)" submitLabel="سجّلني" />
        </section>
      ) : (
        <section className="card p-8">
          <h2 className="mb-2 text-2xl font-extrabold text-navy-900">مهتم بهذه الدورة؟</h2>
          <p className="mb-6 text-slate-600">أرسل بياناتك وسنبلغك بالموعد القادم.</p>
          <RequestForm
            kind="course"
            subject={`بلّغني بموعد: ${c.title}`}
            showOrganization
            messageLabel="ملاحظات (اختياري)"
            submitLabel="بلّغني بالموعد"
          />
        </section>
      )}
    </article>
  );
}
