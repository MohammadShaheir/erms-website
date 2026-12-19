/**
 * One-time data changes for the live database, run automatically on every
 * production deploy (scripts/deploy-db.ts) after the schema is synced.
 *
 * Each migration runs once: its id is recorded in the Setting row
 * "_dataMigrations", so later admin edits are never undone by a redeploy.
 * Add new entries at the end; never rename or reorder existing ids.
 */
import type { PrismaClient } from "@prisma/client";
import { SETTING_DEFAULTS } from "../lib/settingDefaults";
import { SAFETY_GUIDES } from "./data/safetyGuides";
import { WINTER_GUIDES } from "./data/winterGuides";
import { LAUNCH_NEWS, WINTER_ARTICLE } from "./data/news202612";

type Migration = { id: string; run: (db: PrismaClient, log: (m: string) => void) => Promise<void> };

const OLD_HISTORY =
  "تأسست الجمعية من قِبل طلبة الدراسات العليا لهندسة المخاطر وأُشهرت في عام 2011 تحت رقم 3880، وتولى رئاستها أ.د/ فؤاد خلف أستاذ هندسة البترول بكلية الهندسة جامعة القاهرة، واتخذت الجمعية مقرًا لها بمبنى 32 بالكلية.";

const DEMO_NEWS_TITLE = "دورة تدريبية جديدة في مكافحة الحرائق";

const textFixes: [string, string][] = [
  // Founders: one wording across the site.
  [
    "أسسها مجموعة من الأساتذة والدارسين المهتمين بعلوم المخاطر بكلية الهندسة جامعة القاهرة",
    "أسسها مجموعة من أساتذة وطلبة الدراسات العليا لهندسة المخاطر بكلية الهندسة جامعة القاهرة",
  ],
  // Admin-only note that leaked into the public PhD description.
  [" (يمكن تعديل تفاصيل البرنامج ومقرراته من لوحة التحكم)", ""],
  // No external accreditation is confirmed.
  ["شهادة معتمدة من الجمعية", "شهادة حضور من الجمعية"],
];

function fix(text: string): string {
  let out = text;
  for (const [from, to] of textFixes) out = out.split(from).join(to);
  return out;
}

async function phase1ContentFixes(db: PrismaClient, log: (m: string) => void) {
  let changed = 0;

  // Settings: About history (president wording) and any text fix.
  for (const row of await db.setting.findMany()) {
    const value = row.value.trim() === OLD_HISTORY ? SETTING_DEFAULTS.aboutHistory : fix(row.value);
    if (value !== row.value) {
      await db.setting.update({ where: { key: row.key }, data: { value } });
      log(`setting ${row.key} updated`);
      changed++;
    }
  }

  for (const p of await db.program.findMany()) {
    const description = fix(p.description);
    if (description !== p.description) {
      await db.program.update({ where: { id: p.id }, data: { description } });
      log(`program "${p.title}" updated`);
      changed++;
    }
  }

  // Demo news announcing a fire course that isn't actually scheduled.
  const demo = await db.news.updateMany({
    where: { title: DEMO_NEWS_TITLE, published: true },
    data: { published: false },
  });
  if (demo.count) {
    log(`news "${DEMO_NEWS_TITLE}" unpublished`);
    changed += demo.count;
  }

  for (const n of await db.news.findMany()) {
    const body = fix(n.body);
    const excerpt = fix(n.excerpt);
    if (body !== n.body || excerpt !== n.excerpt) {
      await db.news.update({ where: { id: n.id }, data: { body, excerpt } });
      log(`news "${n.title}" updated`);
      changed++;
    }
  }

  log(changed ? `${changed} item(s) fixed` : "nothing to fix");
}

async function safetyGuides(db: PrismaClient, log: (m: string) => void) {
  if ((await db.safetyGuide.count()) > 0) return log("guides already exist, skipped");
  await db.safetyGuide.createMany({
    data: SAFETY_GUIDES.map((g, i) => ({
      title: g.title,
      icon: g.icon,
      summary: g.summary,
      doSteps: g.doSteps.join("\n"),
      dontSteps: g.dontSteps.join("\n"),
      callWhen: g.callWhen,
      sources: g.sources.join("\n"),
      order: i + 1,
    })),
  });
  log(`${SAFETY_GUIDES.length} guides added`);
}

async function winterGuides(db: PrismaClient, log: (m: string) => void) {
  const last = await db.safetyGuide.aggregate({ _max: { order: true } });
  let order = last._max.order ?? 0;
  for (const g of WINTER_GUIDES) {
    if (await db.safetyGuide.findFirst({ where: { title: g.title } })) {
      log(`"${g.title}" already exists, skipped`);
      continue;
    }
    await db.safetyGuide.create({
      data: {
        title: g.title,
        icon: g.icon,
        summary: g.summary,
        doSteps: g.doSteps.join("\n"),
        dontSteps: g.dontSteps.join("\n"),
        callWhen: g.callWhen,
        sources: g.sources.join("\n"),
        order: ++order,
      },
    });
    log(`"${g.title}" added`);
  }
}

// The NTRA-only source line that may have been saved from the settings page.
const OLD_EMERGENCY_SOURCES =
  "الجهاز القومي لتنظيم الاتصالات (NTRA): أرقام الطوارئ في مصر|https://www.itu.int/en/ITU-T/Workshops-and-Seminars/bsg/20191022/Documents/Yasmina%20Alaa%20-%20Emergency%20Numbers.pdf";

async function egyptianEmergencySource(db: PrismaClient, log: (m: string) => void) {
  const row = await db.setting.findUnique({ where: { key: "emergencySources" } });
  if (row && row.value.trim() === OLD_EMERGENCY_SOURCES) {
    await db.setting.update({ where: { key: "emergencySources" }, data: { value: SETTING_DEFAULTS.emergencySources } });
    return log("saved value updated");
  }
  log(row ? "edited from admin, left as is" : "not saved, code default applies");
}

// The society's official WhatsApp number (Mohammad, 2026-12-12). A group
// invite link must never be shown on the site, so it is replaced too.
async function officialWhatsapp(db: PrismaClient, log: (m: string) => void) {
  const row = await db.setting.findUnique({ where: { key: "whatsapp" } });
  const v = row?.value.trim() ?? "";
  if (v && !/chat\.whatsapp\.com/i.test(v)) return log("a number is already set, left as is");
  await db.setting.upsert({
    where: { key: "whatsapp" },
    update: { value: SETTING_DEFAULTS.whatsapp },
    create: { key: "whatsapp", value: SETTING_DEFAULTS.whatsapp },
  });
  log("official number set");
}

async function addNews(db: PrismaClient, log: (m: string) => void, item: { title: string; excerpt: string; body: string }) {
  if (await db.news.findFirst({ where: { title: item.title } })) return log("already exists, skipped");
  await db.news.create({ data: { ...item, published: true } });
  log(`"${item.title}" published`);
}

export const DATA_MIGRATIONS: Migration[] = [
  { id: "2026-12-11-phase1-content-fixes", run: phase1ContentFixes },
  { id: "2026-12-11-safety-guides", run: safetyGuides },
  { id: "2026-12-12-winter-guides", run: winterGuides },
  { id: "2026-12-12-egyptian-emergency-source", run: egyptianEmergencySource },
  { id: "2026-12-12-launch-news", run: (db, log) => addNews(db, log, LAUNCH_NEWS) },
  { id: "2026-12-12-winter-article", run: (db, log) => addNews(db, log, WINTER_ARTICLE) },
  { id: "2026-12-12-official-whatsapp", run: officialWhatsapp },
];

const KEY = "_dataMigrations";

export async function runDataMigrations(db: PrismaClient) {
  const row = await db.setting.findUnique({ where: { key: KEY } });
  const done: string[] = row ? JSON.parse(row.value) : [];
  for (const m of DATA_MIGRATIONS) {
    if (done.includes(m.id)) continue;
    const log = (msg: string) => console.log(`[data] ${m.id}: ${msg}`);
    await m.run(db, log);
    done.push(m.id);
    await db.setting.upsert({
      where: { key: KEY },
      update: { value: JSON.stringify(done) },
      create: { key: KEY, value: JSON.stringify(done) },
    });
  }
  console.log(`[data] up to date (${done.length} migration(s) applied)`);
}
