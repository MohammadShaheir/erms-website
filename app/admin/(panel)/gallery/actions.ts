"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveUpload } from "@/lib/upload";

function albumFields(formData: FormData) {
  const text = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    title: text("title"),
    date: text("date"),
    location: text("location"),
    description: text("description"),
    order: Number(formData.get("order")) || 0,
    published: formData.get("published") === "on",
  };
}

async function savePhotos(albumId: number, formData: FormData) {
  const files = formData.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  const last = await db.photo.aggregate({ where: { albumId }, _max: { order: true } });
  let order = last._max.order ?? 0;
  for (const file of files) {
    const url = await saveUpload(file);
    if (url) await db.photo.create({ data: { albumId, url, order: ++order } });
  }
}

export async function createAlbum(formData: FormData) {
  await requireAdmin();
  const album = await db.album.create({ data: albumFields(formData) });
  await savePhotos(album.id, formData);
  revalidatePath("/", "layout");
  redirect(`/admin/gallery/${album.id}`);
}

export async function updateAlbum(id: number, formData: FormData) {
  await requireAdmin();
  await db.album.update({ where: { id }, data: albumFields(formData) });
  await savePhotos(id, formData);
  revalidatePath("/", "layout");
  redirect(`/admin/gallery/${id}`);
}

export async function deleteAlbum(id: number) {
  await requireAdmin();
  await db.album.delete({ where: { id } });
  revalidatePath("/", "layout");
}

export async function updatePhotoCaption(id: number, formData: FormData) {
  await requireAdmin();
  const photo = await db.photo.update({ where: { id }, data: { caption: String(formData.get("caption") ?? "").trim() } });
  revalidatePath(`/admin/gallery/${photo.albumId}`);
  revalidatePath(`/gallery/${photo.albumId}`);
}

export async function deletePhoto(id: number) {
  await requireAdmin();
  const photo = await db.photo.delete({ where: { id } });
  revalidatePath(`/admin/gallery/${photo.albumId}`);
  revalidatePath(`/gallery/${photo.albumId}`);
}
