export type WhatsappContact = { href: string; label: string; isNumber: boolean };

/**
 * Turns the admin's WhatsApp setting into a link. It accepts either a group
 * invite link (https://chat.whatsapp.com/...) or an Egyptian phone number
 * like 010xxxxxxxx or +2010xxxxxxxx.
 */
export function whatsappContact(value: string | undefined): WhatsappContact | null {
  const v = (value ?? "").trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) {
    let url: URL;
    try {
      url = new URL(v);
    } catch {
      return null;
    }
    if (url.hostname === "chat.whatsapp.com") {
      return { href: url.toString(), label: "انضم لمجموعة واتساب الجمعية", isNumber: false };
    }
    if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) {
      return { href: url.toString(), label: "تواصل معنا على واتساب", isNumber: false };
    }
    return null;
  }
  let digits = v.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "2" + digits; // local Egyptian format
  return { href: `https://wa.me/${digits}`, label: v, isNumber: true };
}
