import { getSettings } from "@/lib/settings";
import { lines } from "@/lib/emergency";
import PageHeader from "@/components/PageHeader";
import RequestForm from "@/components/RequestForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "عضوية الجمعية" };

export default async function MembershipPage() {
  const settings = await getSettings();
  const terms = lines(settings.membership ?? "");
  return (
    <>
      <PageHeader title="عضوية الجمعية" subtitle="انضم للمهتمين بمجال المخاطر والسلامة" />
      <section className="mx-auto max-w-4xl px-4 py-14">
        {terms.length > 0 && (
          <div className="card mb-10 p-8">
            <h2 className="mb-4 text-xl font-extrabold text-navy-900">شروط العضوية</h2>
            <ol className="list-decimal space-y-3 pr-6 leading-8 text-slate-700 marker:font-extrabold marker:text-accent">
              {terms.map((t, i) => <li key={i}>{t}</li>)}
            </ol>
          </div>
        )}
        <div className="card p-8">
          <h2 className="mb-2 text-xl font-extrabold text-navy-900">طلب عضوية</h2>
          <p className="mb-6 text-sm text-slate-600">
            ابعت بياناتك، والجمعية هتتواصل معاك بخطوات التقديم الرسمية وطريقة سداد الرسوم. قبول العضوية بقرار من مجلس الإدارة.
          </p>
          <RequestForm
            kind="membership"
            subject="طلب عضوية"
            messageLabel="المؤهل والمهنة واهتمامك بمجال المخاطر"
            submitLabel="إرسال طلب العضوية"
          />
        </div>
      </section>
    </>
  );
}
