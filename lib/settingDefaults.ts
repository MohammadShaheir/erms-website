/**
 * Default values for settings. A default is used when the key is missing
 * from the database or saved empty, so new content shows up on the site
 * right away and can still be edited from the admin settings page.
 */
export const SETTING_DEFAULTS: Record<string, string> = {
  whatsapp: "+20 112 280 1280",
  founderFacebook: "https://www.facebook.com/share/1ELYtaoZw6/?mibextid=wwXIfr",
  aboutIntro:
    "الجمعية المصرية لدرء المخاطر هي إحدى جمعيات المجتمع المدني.\nإن هدف الجمعية التي أُنشئت من أجله هو نشر ثقافة الأمان ونشر الوعي بالمخاطر من أجل سلامة الفرد والمجتمع.",
  aboutHistory:
    "أسس الجمعية مجموعة من أساتذة وطلبة الدراسات العليا لهندسة المخاطر بكلية الهندسة جامعة القاهرة، وأُشهرت في عام 2011 تحت رقم 3880، وكان من مؤسسيها أ.د. فؤاد خلف أستاذ هندسة البترول بكلية الهندسة جامعة القاهرة الذي تولى رئاستها عند تأسيسها، واتخذت الجمعية مقرًا لها بمبنى 32 بالكلية.\nوتترأس الجمعية حاليًا أ.د. فاطمة الزهراء عاشور.",
  aboutFounders:
    "أساتذة جامعيون، مهندسون، أطباء وآخرون، وجميعهم يتمتعون بخبرات علمية وعملية.",
  aboutGoals:
    "الجمعية هي كيان وطني مجتمعي يعمل لخدمة المجتمع ولا يهدف إلى الربح.",
  aboutMission:
    "نشر العلم وتنمية المجتمع من خلال مفهوم درء المخاطر وتحقيق الأمن والسلامة.",
  aboutTargets: "كل أطياف وأنشطة المجتمع.",
  aboutAchievements: [
    "قامت الجمعية متمثلة في بعض أعضائها بإلقاء محاضرات وعمل تجارب مقاومة حريق وتدريب على عمليات الإخلاء في العديد من الأماكن، حتى يكون الأفراد على دراية بإخلاء المبنى من الأفراد وتأمين المكان إذا ما حدث مكروه (حريق أو زلزال) لا قدر الله.",
    "كذلك قام بعض أفراد الجمعية بعملية تقييم شاملة لمباني هندسة القاهرة لبيان مصادر الخطر والتنبيه عليها.",
  ].join("\n"),
  aboutMotto: "SAFETY IS NO ACCIDENT\nQUALITY IS NO MISTAKE",
  // One number per line: name|number. Sources: NTRA Egypt (numbering dept.)
  // and the UK FCDO Egypt travel advice; review before changing.
  emergencyNumbers: [
    "الإسعاف|123",
    "المطافئ والحماية المدنية|180",
    "شرطة النجدة|122",
    "طوارئ الغاز|129",
    "طوارئ الكهرباء|121",
    "طوارئ المياه|125",
    "شرطة السياحة|126",
  ].join("\n"),
  // Shown under the emergency numbers: one "title|url" per line.
  emergencySources: [
    "محافظة الشرقية: أرقام الطوارئ|https://projects.sharkia.gov.eg/portal/emergency",
    "عرض للجهاز القومي لتنظيم الاتصالات (NTRA) في الاتحاد الدولي للاتصالات (2019): أرقام الطوارئ في مصر|https://www.itu.int/en/ITU-T/Workshops-and-Seminars/bsg/20191022/Documents/Yasmina%20Alaa%20-%20Emergency%20Numbers.pdf",
  ].join("\n"),
  // Printable home safety checklist (/safety-checklist): "# heading" starts a
  // section, every other line is one item.
  homeChecklist: [
    "# الغاز",
    "خرطوم البوتاجاز أو الأنبوبة سليم، مفيهوش شروخ، ومتثبت كويس بأفيز، ولو عليه تاريخ صلاحية فهو لسه ساري.",
    "الأنبوبة واقفة على طول وبعيد عن أي مصدر حرارة.",
    "سخان الغاز له مدخنة طالعة لبره، واتعمله صيانة خلال آخر سنة.",
    "المكان اللي فيه أجهزة غاز فيه تهوية دايمة.",
    "كل اللي في البيت عارفين مكان محبس الغاز الرئيسي وإزاي يقفلوه.",
    "# الكهربا",
    "في لوحة الكهربا قاطع حماية من التسرب الأرضي (RCD)، وبنجرب زرار الاختبار (T) بتاعه كل 3 شهور.",
    "مفيش فيش أو برايز سخنة أو عليها آثار حرق، ومفيش أسلاك مقشرة.",
    "المشتركات (الماليتة) مش محمّلة بأجهزة كتير عالية الاستهلاك.",
    "كل اللي في البيت عارفين مكان المفتاح الرئيسي في اللوحة.",
    "# الحريق",
    "في طفاية حريق بودرة متعددة الأغراض (ABC) في البيت، متعلقة قريب من المطبخ وقريب من باب خروج، والعداد بتاعها في المنطقة الخضرا.",
    "الكبار في البيت عارفين يستخدموها: اسحب المسمار، وجّه على قاعدة النار، اضغط، وحرّك يمين وشمال.",
    "في جهاز إنذار دخان جنب أوض النوم، وبنجربه مرة كل شهر.",
    "# الخروج والطوارئ",
    "السلم وطريق الخروج فاضيين من الكراكيب.",
    "مفتاح باب الشقة في مكان معروف قريب من الباب.",
    "حديد الشبابيك والبلكونات (الحماية) ليه فتحة أو باب بيتفتح من جوه، ومفتاحه في مكان معروف.",
    "كل اللي في البيت حافظين أرقام الطوارئ (إسعاف 123، مطافئ 180، غاز 129، كهربا 121) ومتفقين على مكان تجمع بره البيت.",
  ].join("\n"),
  homeChecklistSources: [
    "إدارة الحرائق الأمريكية (USFA): أجهزة إنذار الدخان|https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/",
    "الصليب الأحمر الأمريكي: معدات السلامة من الحرائق|https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/fire-safety-equipment.html",
    "حكومة غرب أستراليا: قواطع الحماية من التسرب (RCD)|https://www.wa.gov.au/government/multi-step-guides/electrical-safety-home/rcd-safety-switches",
    "حكومة كوينزلاند: السلامة مع أنابيب الغاز|https://www.qld.gov.au/emergency/safety/home/gas/cylinder-safety",
    "مراكز السيطرة على الأمراض الأمريكية (CDC): أساسيات التسمم بأول أكسيد الكربون|https://www.cdc.gov/carbon-monoxide/about/index.html",
  ].join("\n"),
  // "on": /membership shows the online application form; "off": terms + contact link only.
  membershipOnline: "on",
  aboutMottoAr: "السلامة ليست وليدة الصدفة\nوالجودة لا تأتي بالخطأ",
};
