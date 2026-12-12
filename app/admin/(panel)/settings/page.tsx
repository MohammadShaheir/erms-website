import { getSettings } from "@/lib/settings";
import { saveSettings } from "./actions";
import PasswordForm from "./PasswordForm";

export const dynamic = "force-dynamic";

const textFields: [string, string][] = [
  ["siteName", "اسم الموقع"],
  ["heroTitle", "عنوان الواجهة الرئيسية"],
  ["heroSubtitle", "النص التعريفي في الواجهة"],
  ["email", "البريد الإلكتروني"],
  ["phone1", "هاتف 1"],
  ["phone2", "هاتف 2"],
  ["whatsapp", "واتساب: رقم (01012345678) أو رابط دعوة جروب (https://chat.whatsapp.com/...)"],
  ["address", "العنوان"],
  ["facebook", "رابط صفحة الجمعية على فيسبوك"],
  ["founderFacebook", "رابط فيسبوك أ.د/ فؤاد خلف (صفحة من نحن)"],
  ["regNumber", "رقم الإشهار"],
  ["foundedDate", "تاريخ التأسيس"],
];

const areaFields: [string, string, number][] = [
  ["aboutBrief", "نبذة مختصرة (الصفحة الرئيسية)", 4],
  ["aboutIntro", "نبذة عن الجمعية (صفحة من نحن)", 4],
  ["aboutHistory", "تاريخيًا", 4],
  ["aboutFounders", "المؤسسون", 2],
  ["aboutGoals", "أهداف الجمعية", 2],
  ["aboutMission", "رسالة الجمعية", 2],
  ["aboutTargets", "الفئات المستهدفة", 2],
  ["aboutAchievements", "أنشطة قامت بها الجمعية (كل نشاط في سطر)", 5],
  ["aboutMotto", "مفهوم رسالة الجمعية (كل جملة في سطر)", 2],
  ["aboutMottoAr", "ترجمة مفهوم الرسالة بالعربي (كل جملة في سطر)", 2],
  ["activities", "أنشطة الجمعية (كل نشاط في سطر)", 8],
  ["membership", "شروط العضوية (كل شرط في سطر)", 6],
  ["emergencyNumbers", "أرقام الطوارئ (كل رقم في سطر بالشكل: الاسم|الرقم)", 8],
  ["emergencySources", "مصادر أرقام الطوارئ (كل مصدر في سطر بالشكل: اسم المصدر|الرابط)", 2],
  ["homeChecklist", "قائمة فحص أمان البيت (سطر يبدأ بـ # عنوان قسم، وكل سطر تاني بند)", 12],
  ["homeChecklistSources", "مصادر قائمة الفحص (اسم المصدر|الرابط)", 4],
];

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="max-w-4xl">
      <h1 className="mb-6 text-2xl font-extrabold text-navy-900">إعدادات الموقع</h1>

      <form action={saveSettings} className="card space-y-5 p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {textFields.map(([key, label]) => (
            <div key={key}>
              <label className="label text-sm">{label}</label>
              <input name={key} defaultValue={settings[key] ?? ""} className="input" />
            </div>
          ))}
        </div>
        {areaFields.map(([key, label, rows]) => (
          <div key={key}>
            <label className="label text-sm">{label}</label>
            <textarea name={key} rows={rows} defaultValue={settings[key] ?? ""} className="input" />
          </div>
        ))}
        <div>
          <label className="label text-sm">استقبال طلبات العضوية أونلاين</label>
          <select name="membershipOnline" defaultValue={settings.membershipOnline ?? "on"} className="input">
            <option value="on">مفتوح: صفحة العضوية فيها نموذج طلب انضمام مبدئي</option>
            <option value="off">مقفول: الصفحة تعرض الشروط بس ومعاها «للانضمام تواصل معنا»</option>
          </select>
        </div>
        <button className="btn-primary">حفظ الإعدادات</button>
      </form>

      <div className="card mt-8 max-w-md p-6">
        <h2 className="mb-4 text-lg font-extrabold text-navy-900">🔒 تغيير كلمة المرور</h2>
        <PasswordForm />
      </div>
    </div>
  );
}
