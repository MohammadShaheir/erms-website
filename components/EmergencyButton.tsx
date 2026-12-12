import Link from "next/link";

/** Always-visible shortcut to the emergency numbers page. */
export default function EmergencyButton() {
  return (
    <Link
      href="/emergency"
      aria-label="أرقام الطوارئ"
      className="print:hidden fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-red-600 px-4 py-3 font-extrabold text-white shadow-xl ring-4 ring-red-600/20 transition hover:bg-red-700"
    >
      <span aria-hidden>🚨</span>
      <span>طوارئ</span>
    </Link>
  );
}
