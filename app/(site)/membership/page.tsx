import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { lines } from "@/lib/emergency";
import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "عضوية الجمعية" };

export default async function MembershipPage() {
  const settings = await getSettings();
  const terms = lines(settings.membership ?? "");
  const online = settings.membershipOnline !== "off";
  return (
    <>
      <PageHeader title="عضوية الجمعية" subtitle="انضم إلى المهتمين بمجال المخاطر والسلامة" />
      <section className="mx-auto max-w-4xl px-4 py-14">
        {terms.length > 0 && (
          <div className="card mb-10 p-8">
            <h2 className="mb-4 text-xl font-extrabold text-navy-900">شروط العضوية</h2>
            <ol className="list-decimal space-y-3 pr-6 leading-8 text-slate-700 marker:font-extrabold marker:text-accent">
              {terms.map((t, i) => <li key={i}>{t}</li>)}
            </ol>
          </div>
        )}
        {online ? (
          <div className="card p-8">
            <h2 className="mb-2 text-xl font-extrabold text-navy-900">طلب انضمام مبدئي</h2>
            <p className="mb-6 text-sm text-slate-600">
              أرسل بياناتك، وستتواصل معك الجمعية بخطوات التقديم الرسمية وطريقة سداد الرسوم. يصدر قبول العضوية بقرار من مجلس الإدارة.
            </p>
            <RequestForm
              kind="membership"
              subject="طلب عضوية"
              messageLabel="المؤهل والمهنة واهتمامك بمجال المخاطر"
              submitLabel="إرسال طلب الانضمام"
              requirePhone
            />
          </div>
        ) : (
          <div className="rounded-xl bg-navy-50 p-8 text-center">
            <h2 className="mb-2 text-xl font-extrabold text-navy-900">للانضمام تواصل معنا</h2>
            <p className="mb-5 text-slate-600">ستوضح لك الجمعية خطوات التقديم الرسمية وطريقة سداد الرسوم.</p>
            <Link href="/contact" className="btn-primary">اتصل بنا</Link>
          </div>
        )}
      </section>
    </>
  );
}
