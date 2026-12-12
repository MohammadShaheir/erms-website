import Link from "next/link";
import { db } from "@/lib/db";
import { KIND_LABELS } from "@/lib/requestKinds";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [news, conferences, courses, programs, journal, board, messages, unread] = await Promise.all([
    db.news.count(),
    db.conference.count(),
    db.course.count(),
    db.program.count(),
    db.journalIssue.count(),
    db.boardMember.count(),
    db.contactMessage.count(),
    db.contactMessage.count({ where: { read: false } }),
  ]);

  const unreadByKind = await db.contactMessage.groupBy({ by: ["kind"], where: { read: false }, _count: true });

  const cards = [
    { label: "الأخبار", count: news, href: "/admin/news", icon: "📰" },
    { label: "المؤتمرات", count: conferences, href: "/admin/conferences", icon: "🎤" },
    { label: "الدورات التدريبية", count: courses, href: "/admin/courses", icon: "🎓" },
    { label: "البرامج الدراسية", count: programs, href: "/admin/programs", icon: "📚" },
    { label: "أعداد المجلة", count: journal, href: "/admin/journal", icon: "📖" },
    { label: "أعضاء مجلس الإدارة", count: board, href: "/admin/board", icon: "👥" },
    { label: "الرسائل", count: messages, href: "/admin/messages", icon: "✉️", badge: unread },
  ];

  return (
    <div>
      <h1 className="mb-8 text-2xl font-extrabold text-navy-900">مرحبًا بك في لوحة التحكم</h1>
      {unread > 0 && (
        <div className="mb-8 rounded-xl border-2 border-accent bg-accent/10 p-5">
          <div className="mb-3 text-lg font-extrabold text-navy-900">📬 عندك {unread} طلب/رسالة جديدة محتاجة رد</div>
          <div className="flex flex-wrap gap-2">
            {unreadByKind.map((k) => (
              <Link
                key={k.kind}
                href={`/admin/messages?kind=${k.kind}`}
                className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-navy-900 shadow-sm hover:bg-navy-50"
              >
                {KIND_LABELS[k.kind] ?? k.kind}: {k._count}
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="card relative p-6 hover:border-navy-600">
            <div className="mb-3 text-3xl">{c.icon}</div>
            <div className="text-3xl font-extrabold text-navy-900">{c.count}</div>
            <div className="mt-1 font-bold text-slate-500">{c.label}</div>
            {c.badge ? (
              <span className="absolute left-4 top-4 rounded-full bg-accent px-2.5 py-1 text-xs font-extrabold text-navy-900">
                {c.badge} جديدة
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
