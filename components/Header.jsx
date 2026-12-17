"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { nav, company } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled || open ? "border-line bg-white/95 backdrop-blur" : "border-transparent bg-white"}`}>
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="ETHOS ana sayfa" className="flex items-center gap-3">
          <Logo className="h-7 w-auto" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className={`relative text-[15px] font-medium transition-colors hover:text-ink ${active(n.href) ? "text-ink" : "text-stone"}`}>
              {n.label}
              {active(n.href) && <span className="absolute -bottom-[25px] left-0 h-[2px] w-full bg-ember" />}
            </Link>
          ))}
        </nav>
        <a href={company.phoneHref} className="hidden items-center gap-2 rounded-full bg-coal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink lg:inline-flex">
          <Phone size={16} /> {company.phone}
        </a>
        <button onClick={() => setOpen(!open)} className="-mr-2 p-2 lg:hidden" aria-label="Menüyü aç/kapat" aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}
                className={`border-b border-line py-3.5 text-base font-medium last:border-0 ${active(n.href) ? "text-ember" : "text-ink"}`}>
                {n.label}
              </Link>
            ))}
            <a href={company.phoneHref} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-coal px-4 py-3 text-sm font-semibold text-white">
              <Phone size={16} /> {company.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
