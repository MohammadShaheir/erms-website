"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function fields(formData: FormData) {
  return {
    question: String(formData.get("question") ?? "").trim(),
    answer: String(formData.get("answer") ?? "").trim(),
    order: Number(formData.get("order")) || 0,
    published: formData.get("published") === "on",
  };
}

export async function createFaq(formData: FormData) {
  await requireAdmin();
  await db.faq.create({ data: fields(formData) });
  revalidatePath("/", "layout");
}

export async function updateFaq(id: number, formData: FormData) {
  await requireAdmin();
  await db.faq.update({ where: { id }, data: fields(formData) });
  revalidatePath("/", "layout");
}

export async function deleteFaq(id: number) {
  await requireAdmin();
  await db.faq.delete({ where: { id } });
  revalidatePath("/", "layout");
}
