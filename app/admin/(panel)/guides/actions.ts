"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function fields(formData: FormData) {
  const text = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    title: text("title"),
    icon: text("icon") || "⚠️",
    summary: text("summary"),
    doSteps: text("doSteps"),
    dontSteps: text("dontSteps"),
    callWhen: text("callWhen"),
    reviewedBy: text("reviewedBy"),
    sources: text("sources"),
    order: Number(formData.get("order")) || 0,
    published: formData.get("published") === "on",
  };
}

export async function createGuide(formData: FormData) {
  await requireAdmin();
  await db.safetyGuide.create({ data: fields(formData) });
  revalidatePath("/emergency");
  redirect("/admin/guides");
}

export async function updateGuide(id: number, formData: FormData) {
  await requireAdmin();
  await db.safetyGuide.update({ where: { id }, data: fields(formData) });
  revalidatePath("/emergency");
  redirect("/admin/guides");
}

export async function deleteGuide(id: number) {
  await requireAdmin();
  await db.safetyGuide.delete({ where: { id } });
  revalidatePath("/admin/guides");
  revalidatePath("/emergency");
}
