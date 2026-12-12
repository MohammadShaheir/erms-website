"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveUpload } from "@/lib/upload";

function fields(formData: FormData) {
  const url = String(formData.get("url") ?? "").trim();
  return {
    name: String(formData.get("name") ?? "").trim(),
    url: /^https?:\/\//i.test(url) ? url : "",
    order: Number(formData.get("order")) || 0,
    published: formData.get("published") === "on",
  };
}

export async function createPartner(formData: FormData) {
  await requireAdmin();
  const logo = await saveUpload(formData.get("logo") as File | null);
  await db.partner.create({ data: { ...fields(formData), logo } });
  revalidatePath("/", "layout");
}

export async function updatePartner(id: number, formData: FormData) {
  await requireAdmin();
  const logo = await saveUpload(formData.get("logo") as File | null);
  await db.partner.update({ where: { id }, data: { ...fields(formData), ...(logo ? { logo } : {}) } });
  revalidatePath("/", "layout");
}

export async function deletePartner(id: number) {
  await requireAdmin();
  await db.partner.delete({ where: { id } });
  revalidatePath("/", "layout");
}
