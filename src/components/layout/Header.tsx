"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ChurchInfo } from "@/lib/content";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Visitante", href: "/visitante" },
  { label: "Ministérios", href: "/ministerios" },
  { label: "Departamentos", href: "/departamentos" },
  { label: "Contato", href: "/contato" },
];

export function Header({ churchInfo }: { churchInfo: ChurchInfo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#d6f5f0]"
          : "bg-white"
      }`}
    >
      {/* Top micro-bar: address + service times */}
      <div className="hidden lg:block bg-[#0a2924] text-white/80 text-xs font-body">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-1.5 flex items-center justify-between">
          <span>
            📍 Av. Cosme Ferreira, 2690 · Aleixo · Manaus, AM
          </span>
          <span className="flex items-center gap-4">
            <span>🕗 Dom 8h e 19h &nbsp;·&nbsp; Qua 19h30 &nbsp;·&nbsp; Sáb 19h30</span>
            <a
              href="https://www.youtube.com/@videosibcl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#32cdb6] hover:text-[#5bd7c5] font-medium transition-colors"
            >
              Assistir online →
            </a>
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#32cdb6] flex items-center justify-center group-hover:bg-[#28a492] transition-colors">
            <span className="font-display text-[9px] font-bold text-white leading-none text-center">
              IB<br />CL
            </span>
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="font-display text-[13px] font-bold text-[#0a2924] leading-none">
              Igreja Batista
            </p>
            <p className="text-[11px] text-[#32cdb6] font-body font-semibold tracking-wide">
              Central Leste
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-body font-medium rounded-lg transition-all duration-150 ${
                  active
                    ? "text-[#32cdb6] bg-[#eafaf8]"
                    : "text-[#0a2924] hover:text-[#32cdb6] hover:bg-[#eafaf8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block flex-shrink-0">
          <Link
            href="/visitante"
            className="px-5 py-2.5 bg-[#32cdb6] hover:bg-[#28a492] text-white text-sm font-body font-semibold rounded-lg transition-colors whitespace-nowrap"
          >
            Planejar visita
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-[#0a2924]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-[#eafaf8] ${menuOpen ? "max-h-screen" : "max-h-0"}`}>
        <div className="px-6 py-4 flex flex-col gap-1">
          {/* Mini info bar */}
          <div className="py-3 mb-2 border-b border-[#eafaf8] text-xs text-[#28a492] font-body">
            📍 Av. Cosme Ferreira, 2690 · Aleixo, Manaus<br />
            🕗 Dom 8h e 19h &nbsp;·&nbsp; Qua e Sáb 19h30
          </div>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`py-2.5 px-3 text-sm font-body rounded-lg ${
                pathname === item.href
                  ? "text-[#32cdb6] bg-[#eafaf8] font-semibold"
                  : "text-[#0a2924] hover:bg-[#eafaf8]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/visitante"
            onClick={() => setMenuOpen(false)}
            className="mt-3 py-3 px-4 bg-[#32cdb6] text-white text-center font-semibold rounded-lg font-body text-sm"
          >
            Planejar visita
          </Link>
        </div>
      </div>
    </header>
  );
}
