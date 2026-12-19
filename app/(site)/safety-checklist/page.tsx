import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { lines, parseSources } from "@/lib/emergency";
import PrintButton from "./PrintButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "قائمة فحص أمان البيت" };

type Section = { title: string; items: string[] };

function parseChecklist(value: string): Section[] {
  const sections: Section[] = [];
  for (const line of lines(value)) {
    if (line.startsWith("#")) sections.push({ title: line.replace(/^#+/, "").trim(), items: [] });
    else {
      if (!sections.length) sections.push({ title: "", items: [] });
      sections[sections.length - 1].items.push(line);
    }
  }
  return sections.filter((s) => s.items.length);
}

export default async function SafetyChecklistPage() {
  const settings = await getSettings();
  const sections = parseChecklist(settings.homeChecklist ?? "");
  const sources = parseSources(settings.homeChecklistSources ?? "");

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 print:py-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-900">✅ قائمة فحص أمان البيت</h1>
          <p className="mt-2 text-slate-600">امشي عليها مع أسرتك مرة كل كام شهر، وعلّم على كل بند خلّصته.</p>
        </div>
        <PrintButton />
      </div>

      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.title} className="card break-inside-avoid p-6 print:border print:shadow-none">
            {s.title && <h2 className="mb-4 text-xl font-extrabold text-navy-900">{s.title}</h2>}
            <ul className="space-y-3">
              {s.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 leading-8 text-slate-700">
                  <span aria-hidden className="mt-1.5 inline-block h-5 w-5 shrink-0 rounded border-2 border-navy-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {sources.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-2 font-extrabold text-navy-900">المصادر</h2>
          <ul className="list-disc space-y-1 pr-5 text-sm">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy-600 hover:underline">{s.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-6 text-sm text-slate-500">
        من الجمعية المصرية لدرء المخاطر. القائمة للتوعية ومش بديل عن فحص فني مختص للغاز والكهربا.
      </p>
      <Link href="/emergency" className="mt-4 inline-block font-bold text-navy-600 hover:underline print:hidden">
        ← أرقام الطوارئ وأدلة &quot;تعمل إيه لو&quot;
      </Link>
    </article>
  );
}
