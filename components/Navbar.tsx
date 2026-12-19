"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/conferences", label: "المؤتمرات" },
  { href: "/news", label: "الأخبار" },
  { href: "/journal", label: "المجلة" },
  { href: "/training", label: "التدريب" },
  { href: "/programs", label: "البرامج الدراسية" },
  { href: "/contact", label: "اتصل بنا" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const [pastBanner, setPastBanner] = useState(false);

  // On the home page the banner is the top of the page. Over the banner the bar is
  // see-through with no logo: desktop shows the links floating on it, phones show
  // nothing. Once the banner scrolls away the normal solid bar (logo + menu) appears.
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setPastBanner(window.scrollY > Math.min(window.innerWidth, 1920) / 4 - 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  const overlay = isHome && !pastBanner && !open;

  return (
    <header
      className={`top-0 z-50 transition-colors duration-300 ${overlay ? "max-lg:pointer-events-none" : ""} ${
        isHome ? "fixed inset-x-0" : "sticky"
      } ${overlay ? "bg-transparent" : "bg-navy-900/95 shadow-lg backdrop-blur"}`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center px-4 py-3 ${
          overlay ? "justify-start lg:justify-end" : "justify-between"
        }`}
      >
        <Link href="/" className={`items-center gap-3 ${overlay ? "hidden" : "flex"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.png" alt="" className="h-12 w-auto object-contain sm:h-14" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo-name.png"
            alt="الجمعية المصرية لدرء المخاطر - Egyptian Risk Mitigation Society"
            className="h-7 w-auto object-contain sm:h-9"
          />
        </Link>

        <button
          className={`rounded-lg p-2 text-white transition-opacity duration-300 lg:hidden ${
            overlay ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          tabIndex={overlay ? -1 : undefined}
          onClick={() => setOpen(!open)}
          aria-label="القائمة"
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav
          className={`hidden items-center gap-1 lg:flex ${
            overlay ? "rounded-xl bg-navy-900/50 p-1 shadow-lg backdrop-blur" : ""
          }`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link rounded-lg px-3 py-2 text-sm font-bold transition ${
                pathname === l.href
                  ? "bg-accent text-navy-900"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`mt-2 block rounded-lg px-4 py-2.5 font-bold ${
                pathname === l.href ? "bg-accent text-navy-900" : "text-white hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
