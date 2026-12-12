import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import ServiceForm from "../ServiceForm";
import { updateService } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await db.service.findUnique({ where: { id: Number(id) || 0 } });
  if (!item) notFound();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold text-navy-900">تعديل الخدمة</h1>
      <ServiceForm action={updateService.bind(null, item.id)} item={item} />
    </div>
  );
}
