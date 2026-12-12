import Link from "next/link";
import { db } from "@/lib/db";
import Partners from "@/components/Partners";
import { getSettings } from "@/lib/settings";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
export const metadata = { title: "من نحن" };

const aboutCards: [string, string, string][] = [
  ["aboutHistory", "🏛️", "تاريخيًا"],
  ["aboutFounders", "👥", "المؤسسون"],
  ["aboutGoals", "🎯", "أهداف الجمعية"],
  ["aboutMission", "📜", "رسالة الجمعية"],
  ["aboutTargets", "🤝", "الفئات المستهدفة"],
];

export default async function AboutPage() {
  const [settings, board, committees] = await Promise.all([
    getSettings(),
    db.boardMember.findMany({ orderBy: { order: "asc" } }),
    db.committee.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <>
      <PageHeader title="من نحن" subtitle="تعرف على الجمعية المصرية لدرء المخاطر" />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="section-title">نبذة عن الجمعية</h2>
        <Reveal>
          <p className="prose-ar max-w-4xl text-lg text-slate-700">{settings.aboutIntro}</p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {aboutCards.map(([key, icon, title], i) =>
            settings[key] ? (
              <Reveal key={key} delay={(i % 2) * 100}>
                <div className="card h-full border-r-4 border-r-accent p-6">
                  <h3 className="mb-3 text-xl font-extrabold text-navy-900">
                    {icon} {title}
                  </h3>
                  <p className="prose-ar text-slate-600">{settings[key]}</p>
                  {key === "aboutHistory" && settings.founderFacebook && (
                    <a
                      href={settings.founderFacebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm font-bold text-navy-600 hover:text-accent hover:underline"
                    >
                      صفحة أ.د/ فؤاد خلف على فيسبوك ←
                    </a>
                  )}
                </div>
              </Reveal>
            ) : null
          )}
          <Reveal delay={100}>
            <div className="card h-full p-6">
              <h3 className="mb-3 text-xl font-extrabold text-navy-900">📋 بيانات الإشهار</h3>
              <ul className="space-y-2 leading-8 text-slate-600">
                <li><b>رقم القيد:</b> {settings.regNumber}</li>
                <li><b>تاريخ الإنشاء:</b> {settings.foundedDate}</li>
                <li><b>الجهة الإدارية:</b> إدارة جنوب الجيزة الاجتماعية (وزارة التضامن الاجتماعي)</li>
                <li><b>المقر:</b> {settings.address}</li>
              </ul>
            </div>
          </Reveal>
        </div>

        {settings.aboutAchievements && (
          <Reveal>
            <div className="mt-10">
              <h3 className="mb-4 text-2xl font-extrabold text-navy-900">🧯 أنشطة قامت بها الجمعية</h3>
              <ul className="max-w-4xl space-y-3 leading-8 text-slate-600">
                {settings.aboutAchievements.split("\n").filter(Boolean).map((line, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </section>

      {/* Motto */}
      {settings.aboutMotto && (
        <section className="bg-gradient-to-l from-navy-900 via-navy-700 to-navy-600 py-12 text-center text-white">
          <Reveal>
            <p className="mb-4 font-bold text-navy-100">مفهوم رسالة الجمعية — تتبنى الجمعية مفهوم:</p>
            <div dir="ltr" className="space-y-1 text-2xl font-extrabold tracking-wider sm:text-3xl">
              {settings.aboutMotto.split("\n").filter(Boolean).map((line, i) => (
                <p key={i} className={i % 2 ? "text-accent" : ""}>{line}</p>
              ))}
            </div>
            {settings.aboutMottoAr && (
              <div className="mt-3 space-y-1 text-lg font-bold text-navy-100 sm:text-xl">
                {settings.aboutMottoAr.split("\n").filter(Boolean).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
            {settings.facebook && (
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-bold ring-1 ring-white/30 transition hover:bg-white/20"
              >
                تابعونا على فيسبوك
              </a>
            )}
          </Reveal>
        </section>
      )}

      {/* Board */}
      <section className="bg-navy-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">مجلس الإدارة</h2>
          <div className="grid gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {board.map((m, i) => (
              <Reveal key={m.id} delay={(i % 4) * 100}>
              <div
                className="group relative h-full overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:ring-accent/40"
              >
                {/* Gradient header band */}
                <div className="relative h-24 bg-gradient-to-l from-navy-900 via-navy-700 to-navy-600">
                  <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_120%,#f59e0b,transparent_50%)]" />
                </div>
                {/* Avatar overlapping the band */}
                <div className="relative z-10 -mt-14 flex justify-center">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="h-28 w-28 rounded-full object-cover object-top shadow-lg ring-4 ring-white transition group-hover:ring-accent/60"
                    />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-b from-navy-600 to-navy-900 text-4xl text-white shadow-lg ring-4 ring-white transition group-hover:ring-accent/60">
                      👤
                    </div>
                  )}
                </div>
                <div className="px-5 pb-6 pt-4 text-center">
                  <h3 className="min-h-14 font-extrabold leading-7 text-navy-900">{m.name}</h3>
                  <span className="mt-2 inline-block rounded-full bg-accent/15 px-4 py-1 text-sm font-bold text-accent-dark">
                    {m.role}
                  </span>
                </div>
                {/* Bottom accent line */}
                <div className="absolute bottom-0 right-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Committees */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="section-title">لجان الجمعية</h2>
        <p className="mb-6 text-slate-600">يساعد مجلس إدارة الجمعية عدد من أعضاء الجمعية في اللجان الآتية:</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {committees.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 100}>
              <div className="rounded-xl border-r-4 border-accent bg-navy-50 px-5 py-4 font-extrabold text-navy-900 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
                {c.name}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Membership */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-3xl font-extrabold">عضوية الجمعية</h2>
          <p className="mb-6 text-navy-100">يشترط في عضوية الجمعية ما يلي:</p>
          <ol className="max-w-4xl list-decimal space-y-3 pr-6 leading-8 text-navy-100 marker:font-extrabold marker:text-accent">
            {(settings.membership ?? "").split("\n").filter(Boolean).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
          <Link href="/membership" className="btn-primary mt-8 inline-block">قدّم طلب عضوية</Link>
        </div>
      </section>

      <Partners />
    </>
  );
}
