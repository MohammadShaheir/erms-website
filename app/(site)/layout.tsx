import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyButton from "@/components/EmergencyButton";
import { getSettings } from "@/lib/settings";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, albums, faqs] = await Promise.all([
    getSettings(),
    db.service.count({ where: { published: true } }).catch(() => 0),
    db.album.count({ where: { published: true, photos: { some: {} } } }).catch(() => 0),
    db.faq.count({ where: { published: true } }).catch(() => 0),
  ]);
  // Sections appear in the menu only once they have content.
  const extraLinks = [
    ...(services ? [{ href: "/services", label: "الخدمات" }] : []),
    ...(albums ? [{ href: "/gallery", label: "معرض الصور" }] : []),
  ];
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar extraLinks={extraLinks} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} showFaq={faqs > 0} />
      <EmergencyButton />
    </div>
  );
}
