import { db } from "@/lib/db";
import { SETTING_DEFAULTS } from "@/lib/settingDefaults";

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await db.setting.findMany();
  const stored = Object.fromEntries(
    rows.filter((r) => r.value.trim() !== "").map((r) => [r.key, r.value])
  );
  return { ...SETTING_DEFAULTS, ...stored };
}
