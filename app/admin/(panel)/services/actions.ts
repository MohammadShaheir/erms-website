"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function fields(formData: FormData) {
  const text = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    title: text("title"),
    icon: text("icon") || "🛡️",
    description: text("description"),
    order: Number(formData.get("order")) || 0,
    published: formData.get("published") === "on",
  };
}

export async function createService(formData: FormData) {
  await requireAdmin();
  await db.service.create({ data: fields(formData) });
  revalidatePath("/", "layout");
  redirect("/admin/services");
}

export async function updateService(id: number, formData: FormData) {
  await requireAdmin();
  await db.service.update({ where: { id }, data: fields(formData) });
  revalidatePath("/", "layout");
  redirect("/admin/services");
}

export async function deleteService(id: number) {
  await requireAdmin();
  await db.service.delete({ where: { id } });
  revalidatePath("/", "layout");
}
