import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import RequestForm from "@/components/RequestForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "الخدمات والاستشارات" };

export default async function ServicesPage() {
  const services = await db.service.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { id: "asc" }] });
  // Hidden until the society adds its services from the admin.
  if (!services.length) notFound();

  return (
    <>
      <PageHeader title="الخدمات والاستشارات" subtitle="خدمات الجمعية للشركات والمدارس والمؤسسات" />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100}>
              <div className="card h-full p-6">
                <div className="mb-3 text-4xl">{s.icon}</div>
                <h2 className="mb-2 text-xl font-extrabold text-navy-900">{s.title}</h2>
                <p className="prose-ar text-sm text-slate-600">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-2 text-2xl font-extrabold text-navy-900">اطلب استشارة</h2>
          <p className="mb-6 text-slate-600">أرسل طلبك وسنتواصل معك لتحديد التفاصيل.</p>
          <div className="card p-8">
            <RequestForm
              kind="consultation"
              subjectOptions={services.map((s) => s.title)}
              showOrganization
              messageLabel="صِف المكان أو الطلب باختصار"
              requirePhone
            />
          </div>
        </div>
      </section>
    </>
  );
}
