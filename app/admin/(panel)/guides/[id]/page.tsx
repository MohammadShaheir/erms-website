import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import GuideForm from "../GuideForm";
import { updateGuide } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.safetyGuide.findUnique({ where: { id: Number(id) || 0 } });
  if (!item) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-navy-900">تعديل دليل السلامة</h1>
      <GuideForm action={updateGuide.bind(null, item.id)} item={item} />
    </div>
  );
}
