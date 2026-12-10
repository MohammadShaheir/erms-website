/**
 * Default values for settings. A default is used when the key is missing
 * from the database or saved empty, so new content shows up on the site
 * right away and can still be edited from the admin settings page.
 */
export const SETTING_DEFAULTS: Record<string, string> = {
  founderFacebook: "https://www.facebook.com/share/1ELYtaoZw6/?mibextid=wwXIfr",
  aboutIntro:
    "الجمعية المصرية لدرء المخاطر هي إحدى جمعيات المجتمع المدني.\nإن هدف الجمعية التي أُنشئت من أجله هو نشر ثقافة الأمان ونشر الوعي بالمخاطر من أجل سلامة الفرد والمجتمع.",
  aboutHistory:
    "تأسست الجمعية من قِبل طلبة الدراسات العليا لهندسة المخاطر وأُشهرت في عام 2011 تحت رقم 3880، وتولى رئاستها أ.د/ فؤاد خلف أستاذ هندسة البترول بكلية الهندسة جامعة القاهرة، واتخذت الجمعية مقرًا لها بمبنى 32 بالكلية.",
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
};
