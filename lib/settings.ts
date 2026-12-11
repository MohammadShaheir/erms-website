import { db } from "@/lib/db";
import { SETTING_DEFAULTS } from "@/lib/settingDefaults";

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await db.setting.findMany();
  const stored = Object.fromEntries(
    rows.filter((r) => r.value.trim() !== "").map((r) => [r.key, r.value])
  );
  const settings = { ...SETTING_DEFAULTS, ...stored };
  // The society's Facebook link must never be Prof. Fouad Khalaf's personal
  // page (it was saved there once by mistake); that link lives in founderFacebook.
  if (settings.facebook && settings.facebook.trim() === settings.founderFacebook?.trim()) {
    delete settings.facebook;
  }
  return settings;
}
