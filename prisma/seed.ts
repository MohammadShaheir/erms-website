import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SETTING_DEFAULTS } from "../lib/settingDefaults";
import { SAFETY_GUIDES } from "./data/safetyGuides";

const db = new PrismaClient();

async function main() {
  // ----- Admin -----
  const password = await bcrypt.hash("Erms@3880", 10);
  await db.admin.upsert({
    where: { email: "admin@erms.org.eg" },
    update: {},
    create: { email: "admin@erms.org.eg", password, name: "مدير الموقع" },
  });

  // ----- Settings -----
  const settings: Record<string, string> = {
    ...SETTING_DEFAULTS,
    siteName: "الجمعية المصرية لدرء المخاطر",
    heroTitle: "معًا نحو حياة آمنة للمجتمع",
    heroSubtitle:
      "جمعية خدمية رسالتها نشر ثقافة الأمان وإبراز مكامن الخطر المصاحبة للأنشطة الحياتية من أجل حياة آمنة للمجتمع",
    aboutBrief:
      "الجمعية المصرية لدرء المخاطر هي جمعية خدمية من جمعيات المجتمع المدني مشهرة تحت رقم قيد 3880/2011 وتابعة لإدارة جنوب الجيزة الاجتماعية (وزارة التضامن الاجتماعي)، وهذه الجمعية لا تهدف للربح. أسسها مجموعة من أساتذة وطلبة الدراسات العليا لهندسة المخاطر بكلية الهندسة جامعة القاهرة، وانضم لها الكثير من الأساتذة أصحاب التخصصات المختلفة والمتعددة والمهتمين بدراسة وتحليل المخاطر.",
    aboutFull:
      "الجمعية المصرية لدرء المخاطر هي جمعية خدمية رسالتها نشر ثقافة الأمان وإبراز مكامن الخطر المصاحبة للأنشطة الحياتية من أجل حياة آمنة للمجتمع. تم إنشاء هذه الجمعية في 6/6/2011 تحت رقم قيد 3880 ومقرها مبنى 32 ملحق كلية الهندسة – جامعة القاهرة. ويتكون مجلس الإدارة من (7) أعضاء من الخبراء في مجال المخاطر، وأعضاء الجمعية من السادة المهتمين بمجال المخاطر في جميع التخصصات المختلفة.",
    goals:
      "تهدف الجمعية إلى نشر ثقافة الأمان وإبراز مكامن الخطر المصاحبة للأنشطة الحياتية من أجل حياة آمنة للمجتمع.",
    activities: [
      "التوعية بالمخاطر والوقاية منها ودرئها",
      "إقامة الندوات والمحاضرات الثقافية والعلمية والدينية",
      "دورات تدريبية في تعليم وصيانة الحاسب الآلي",
      "عقد الندوات واللقاءات وورش العمل للتوعية ضد المخدرات والمسكرات وطرق مكافحتها",
      "المشاركة في القوافل الطبية",
      "القيام بكافة الأنشطة التي تخص حماية البيئة والمحافظة عليها مثل عقد الندوات والتشجير والمشاركة في صيانة المرافق وتنظيم المرور",
      "تقديم البرامج والدورات التدريبية على أساليب الإدارة الحديثة والتنمية الإدارية",
      "توعية الجماهير بحقوقهم ومحاربة الغش والتهرب الضريبي والمعاونة في رفع جودة الصناعة",
      "توعية المواطنين بحقوقهم من خلال الندوات والمحاضرات وورش العمل وإجراء البحوث الميدانية",
    ].join("\n"),
    membership: [
      "أن يكون حسن السير والسلوك",
      "أن يكون حاصلًا على مؤهل جامعي",
      "أن يكون مهتمًا بمجال المخاطر",
      'أن يقدم طلبًا للانضمام مصحوبًا برسم العضوية وقدره "100 جنيه"، موضحًا فيه اسمه ولقبه وسنه وجنسيته ومحل إقامته ومهنته وطريقة سداد رسم العضوية. ولا يعطي سداد العضوية أي حقوق لطالب الانضمام قبل صدور قرار مجلس الإدارة بقبوله عضوًا',
      'يسدد الاشتراك السنوي بمبلغ وقدره "100 جنيه"',
    ].join("\n"),
    email: "RMS.3880@GMAIL.COM",
    phone1: "",
    phone2: "",
    whatsapp: "",
    address: "مبنى 32 ملحق كلية الهندسة – جامعة القاهرة، الجيزة، مصر",
    regNumber: "3880/2011",
    foundedDate: "6/6/2011",
  };
  for (const [key, value] of Object.entries(settings)) {
    await db.setting.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  // ----- Board members -----
  if ((await db.boardMember.count()) === 0) {
    await db.boardMember.createMany({
      data: [
        { name: "أ.د. فاطمة الزهراء حنفي السيد عاشور", role: "رئيس مجلس الإدارة", photo: "/img/DrFatima_200.png", order: 1 },
        { name: "م. هدى صابر حافظ السخاوي", role: "نائب رئيس مجلس الإدارة", photo: "/img/huda03.png", order: 2 },
        { name: "م. ابتسام محمد زين العابدين محمد", role: "سكرتير الجمعية", photo: "/img/ebtisam02.png", order: 3 },
        { name: "م. محمد بشير عبدالحكيم بركات", role: "أمين الصندوق", photo: null, order: 4 },
        { name: "م. سامي يوسف متري جرجس", role: "عضو مجلس الإدارة", photo: null, order: 5 },
        { name: "م. سالي محمد عبدالرحمن غانم", role: "عضو مجلس الإدارة", photo: "/img/saly.png", order: 6 },
        { name: "أ. هالة عاشور صالح محمد", role: "عضو مجلس الإدارة", photo: "/img/hala.png", order: 7 },
      ],
    });
  }

  // ----- Committees -----
  if ((await db.committee.count()) === 0) {
    await db.committee.createMany({
      data: [
        { name: "الإعلام", order: 1 },
        { name: "المجلة العلمية", order: 2 },
        { name: "التنسيق والمتابعة", order: 3 },
        { name: "التنمية والموارد", order: 4 },
        { name: "التدريب والاستشارات", order: 5 },
        { name: "البحوث والتدريب", order: 6 },
      ],
    });
  }

  // ----- Training courses -----
  if ((await db.course.count()) === 0) {
    await db.course.createMany({
      data: [
        { title: "مكافحة الحرائق وأنواعها", description: "دورات تدريبية في مجال مكافحة الحرائق والتعرف على أنواع الحرائق المختلفة وطرق التعامل معها.", category: "السلامة", image: "/img/fire2.jpg", order: 1 },
        { title: "السلامة والصحة المهنية", description: "دورات تدريبية في السلامة والصحة المهنية وفق أحدث المعايير المحلية والدولية.", category: "السلامة", image: "/img/osha.jpg", order: 2 },
        { title: "وقاية الأطفال من المخاطر", description: "دورات تدريبية للأطفال على الوقاية من أنواع المخاطر المختلفة بأساليب مبسطة وتفاعلية.", category: "التوعية", image: "/img/child.jpeg", order: 3 },
        { title: "الحفاظ على البيئة", description: "دورات لتعليم طرق الحفاظ على البيئة وحمايتها من الملوثات.", category: "البيئة", image: "/img/enivornment.jpg", order: 4 },
        { title: "التنمية البشرية", description: "دورات في التنمية البشرية تشمل: إدارة الوقت – فريق العمل – خدمة العملاء.", category: "تنمية بشرية", image: "/img/training.jpg", order: 5 },
        { title: "الإسعافات الأولية", description: "دورات في الإسعافات الأولية والتعامل مع الحالات الطارئة.", category: "السلامة", order: 6 },
        { title: "إدارة الأزمات", description: "دورات في إدارة الأزمات والتخطيط للطوارئ.", category: "إدارة", order: 7 },
        { title: "القيادة الآمنة", description: "دورات تدريبية على القيادة الآمنة وقواعد السلامة المرورية.", category: "السلامة", order: 8 },
        { title: "تقييم المخاطر للمنشآت", description: "تقييم المخاطر للمنشآت الصناعية والتجارية والمدارس والجامعات والمستشفيات.", category: "استشارات", image: "/img/risk-management.png", order: 9 },
      ],
    });
  }

  // ----- Programs -----
  if ((await db.program.count()) === 0) {
    const masters = await db.program.create({
      data: {
        slug: "masters",
        title: "ماجستير العلوم في هندسة المخاطر",
        degree: "ماجستير",
        description:
          "ماجستير العلوم في هندسة المخاطر (ماجستير بيني) بكلية الهندسة - جامعة القاهرة. يدرس الدارس في السنة التمهيدية العديد من المقررات الدراسية المتخصصة في تحليل وتقييم وإدارة المخاطر بمختلف أنواعها.",
        admissionReq:
          "يلتحق بالبرنامج كل من هو حاصل على بكالوريوس الهندسة بتقدير تراكمي لا يقل عن (جيد).",
        image: "/img/risk-management.png",
      },
    });
    await db.programCourse.createMany({
      data: [
        { programId: masters.id, code: "عام 600", name: "أسس الكتابة الفنية", creditHours: 3, examHours: 3, order: 1 },
        { programId: masters.id, code: "ريض 61A", name: "الإحصاء وتحليل وتنقيب بيانات المخاطر", creditHours: 2, examHours: 2, order: 2 },
        { programId: masters.id, code: "ريض 61B", name: "بحوث العمليات", creditHours: 2, examHours: 2, order: 3 },
        { programId: masters.id, code: "عام 62A", name: "التفكير النسقي والإبداعي", creditHours: 2, examHours: 2, order: 4 },
        { programId: masters.id, code: "عام 62B", name: "الجوانب النفسية والاجتماعية للمخاطر", creditHours: 2, examHours: 2, order: 5 },
        { programId: masters.id, code: "عام 62C", name: "تقييم المخاطر الصحية والطبيعية", creditHours: 3, examHours: 3, order: 6 },
        { programId: masters.id, code: "مكق 65A", name: "تقييم المخاطر الصناعية", creditHours: 2, examHours: 2, order: 7 },
        { programId: masters.id, code: "كيم 60F", name: "تقييم المخاطر البيئية", creditHours: 2, examHours: 2, order: 8 },
        { programId: masters.id, code: "كهق 63A", name: "تكنولوجيا نظم التحكم في المخاطر", creditHours: 2, examHours: 2, order: 9 },
        { programId: masters.id, code: "عام 62D", name: "مقرر اختياري ودراسة حالة - 1", creditHours: 2, examHours: 2, note: "اختياري", order: 10 },
        { programId: masters.id, code: "عام 62E", name: "مقرر اختياري ودراسة حالة - 2", creditHours: 2, examHours: 2, note: "اختياري", order: 11 },
        { programId: masters.id, code: "عام 69F", name: "رسالة الماجستير", creditHours: 18, examHours: null, note: "إجباري", order: 12 },
      ],
    });
    await db.program.create({
      data: {
        slug: "phd",
        title: "دكتوراه الفلسفة في هندسة المخاطر",
        degree: "دكتوراه",
        description:
          "برنامج دكتوراه الفلسفة في هندسة المخاطر بكلية الهندسة - جامعة القاهرة، يهدف إلى إعداد باحثين متخصصين في تحليل وتقييم وإدارة المخاطر قادرين على إجراء البحوث العلمية المتقدمة في هذا المجال.",
        admissionReq:
          "يلتحق بالبرنامج الحاصلون على درجة الماجستير في هندسة المخاطر أو التخصصات ذات الصلة.",
        image: "/img/eg02.jpg",
      },
    });
  }

  // ----- Sample news -----
  if ((await db.news.count()) === 0) {
    await db.news.createMany({
      data: [
        {
          title: "انطلاق الموقع الإلكتروني الجديد للجمعية",
          excerpt: "أطلقت الجمعية المصرية لدرء المخاطر موقعها الإلكتروني الجديد لخدمة أعضائها والمهتمين بمجال المخاطر.",
          body: "أطلقت الجمعية المصرية لدرء المخاطر موقعها الإلكتروني الجديد لخدمة أعضائها والمهتمين بمجال المخاطر، ويضم الموقع أقسامًا للأخبار والمؤتمرات والدورات التدريبية والبرامج الدراسية.\n\nيمكن للراغبين في الانضمام لعضوية الجمعية التواصل من خلال صفحة اتصل بنا.",
          image: "/img/CaFromUp.jpg",
        },
      ],
    });
  }

  // ----- Sample conference -----
  if ((await db.conference.count()) === 0) {
    await db.conference.create({
      data: {
        title: "المؤتمر العلمي لهندسة المخاطر",
        description:
          "ينظم المؤتمر بالتعاون مع كلية الهندسة - جامعة القاهرة، ويناقش أحدث الأبحاث والتطبيقات في مجالات تحليل وتقييم وإدارة المخاطر. (نموذج تجريبي — يمكن تعديله أو حذفه من لوحة التحكم)",
        location: "كلية الهندسة - جامعة القاهرة",
        image: "/img/eg02.jpg",
        published: false,
      },
    });
  }

  // ----- Sample journal issue -----
  if ((await db.journalIssue.count()) === 0) {
    await db.journalIssue.create({
      data: {
        title: "المجلة العلمية للجمعية - العدد الأول",
        description:
          "المجلة العلمية للجمعية المصرية لدرء المخاطر، تنشر الأبحاث والمقالات العلمية في مجالات المخاطر المختلفة. (نموذج تجريبي — يمكن تعديله أو حذفه من لوحة التحكم)",
        image: "/img/risk-management.png",
        published: false,
      },
    });
  }

  // ----- Safety guides ("what to do if") -----
  if ((await db.safetyGuide.count()) === 0) {
    await db.safetyGuide.createMany({
      data: SAFETY_GUIDES.map((g, i) => ({
        title: g.title,
        icon: g.icon,
        summary: g.summary,
        doSteps: g.doSteps.join("\n"),
        dontSteps: g.dontSteps.join("\n"),
        callWhen: g.callWhen,
        order: i + 1,
        // Drafts until a qualified member reviews them from /admin/guides.
        published: false,
      })),
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
