/**
 * One-time content fixes for a database seeded before these corrections.
 * Run once with: npm run db:fix-content
 *
 * Safe to run more than once: each fix only replaces the exact old wording,
 * so text already edited from the admin panel is left untouched.
 */
import { PrismaClient } from "@prisma/client";
import { SETTING_DEFAULTS } from "../lib/settingDefaults";

const db = new PrismaClient();

const OLD_HISTORY =
  "تأسست الجمعية من قِبل طلبة الدراسات العليا لهندسة المخاطر وأُشهرت في عام 2011 تحت رقم 3880، وتولى رئاستها أ.د/ فؤاد خلف أستاذ هندسة البترول بكلية الهندسة جامعة القاهرة، واتخذت الجمعية مقرًا لها بمبنى 32 بالكلية.";

const textFixes: [string, string][] = [
  // Founders: one wording across the site.
  [
    "أسسها مجموعة من الأساتذة والدارسين المهتمين بعلوم المخاطر بكلية الهندسة جامعة القاهرة",
    "أسسها مجموعة من أساتذة وطلبة الدراسات العليا لهندسة المخاطر بكلية الهندسة جامعة القاهرة",
  ],
  // Admin-only notes that leaked into public text.
  [" (يمكن تعديل تفاصيل البرنامج ومقرراته من لوحة التحكم)", ""],
  [" (نموذج تجريبي — يمكن تعديله أو حذفه من لوحة التحكم)", ""],
  // No external accreditation is confirmed.
  ["شهادة معتمدة من الجمعية", "شهادة حضور من الجمعية"],
];

function fix(text: string): string {
  let out = text;
  for (const [from, to] of textFixes) out = out.split(from).join(to);
  return out;
}

async function main() {
  let changed = 0;

  // Settings: About history (president wording) and any text fix.
  for (const row of await db.setting.findMany()) {
    const value = row.value.trim() === OLD_HISTORY ? SETTING_DEFAULTS.aboutHistory : fix(row.value);
    if (value !== row.value) {
      await db.setting.update({ where: { key: row.key }, data: { value } });
      console.log(`setting ${row.key} updated`);
      changed++;
    }
  }

  for (const p of await db.program.findMany()) {
    const description = fix(p.description);
    if (description !== p.description) {
      await db.program.update({ where: { id: p.id }, data: { description } });
      console.log(`program "${p.title}" updated`);
      changed++;
    }
  }

  for (const n of await db.news.findMany()) {
    const body = fix(n.body);
    const excerpt = fix(n.excerpt);
    if (body !== n.body || excerpt !== n.excerpt) {
      await db.news.update({ where: { id: n.id }, data: { body, excerpt } });
      console.log(`news "${n.title}" updated`);
      changed++;
    }
  }

  for (const c of await db.conference.findMany()) {
    const description = fix(c.description);
    if (description !== c.description) {
      await db.conference.update({ where: { id: c.id }, data: { description } });
      console.log(`conference "${c.title}" updated`);
      changed++;
    }
  }

  for (const j of await db.journalIssue.findMany()) {
    const description = fix(j.description);
    if (description !== j.description) {
      await db.journalIssue.update({ where: { id: j.id }, data: { description } });
      console.log(`journal issue "${j.title}" updated`);
      changed++;
    }
  }

  console.log(changed ? `Done: ${changed} item(s) fixed.` : "Nothing to fix.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
