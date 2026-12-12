import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";
export const metadata = { title: "الأسئلة الشائعة" };

export default async function FaqPage() {
  const faqs = await db.faq.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { id: "asc" }] });
  if (!faqs.length) notFound();
  return (
    <>
      <PageHeader title="الأسئلة الشائعة" />
      <section className="mx-auto max-w-4xl space-y-4 px-4 py-14">
        {faqs.map((f) => (
          <details key={f.id} className="card group p-5">
            <summary className="cursor-pointer list-none text-lg font-extrabold text-navy-900">
              <span className="ml-2 text-accent group-open:hidden">+</span>
              <span className="ml-2 hidden text-accent group-open:inline">−</span>
              {f.question}
            </summary>
            <p className="prose-ar mt-3 text-slate-700">{f.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
