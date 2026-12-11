/** Builds a wa.me link from an Egyptian number like 010xxxxxxxx or +2010xxxxxxxx. */
export function whatsappLink(number: string): string | null {
  let digits = number.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "2" + digits; // local Egyptian format
  return `https://wa.me/${digits}`;
}
