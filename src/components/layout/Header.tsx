"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ChurchInfo } from "@/lib/content";

const NAV_ITEMS = [
  { label: "Inicial", href: "/" },
  { label: "Visitante", href: "/visitante" },
  { label: "Ministérios", href: "/ministerios" },
  { label: "Departamentos", href: "/departamentos" },
  { label: "Contato", href: "/contato" },
];

interface Props {
  churchInfo: ChurchInfo;
}

export function Header({ churchInfo }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const headerBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-[#1a1918]/97 backdrop-blur-md shadow-lg";

  const textColor = "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[#c8a84b] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <span className="font-display text-[10px] font-bold text-[#1a1918] leading-none">
              IB
              <br />
              CL
            </span>
          </div>
          <div className="hidden sm:block">
            <p className={`font-display text-sm font-bold leading-tight ${textColor}`}>
              {churchInfo.shortName}
            </p>
            <p className="text-[10px] text-[#c8a84b] uppercase tracking-widest font-body leading-tight">
              Central Leste
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-body font-medium rounded-md transition-all duration-200
                  ${
                    active
                      ? "text-[#c8a84b]"
                      : `${textColor} hover:text-[#c8a84b]`
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/visitante"
            className="px-5 py-2.5 bg-[#c8a84b] hover:bg-[#e2c97e] text-[#1a1918] text-sm font-body font-semibold rounded-md transition-all duration-200 whitespace-nowrap"
          >
            Planejar visita
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden ${textColor} p-2`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[#1a1918] transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-screen py-4" : "max-h-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3 px-3 text-base font-body border-b border-white/10 last:border-0 transition-colors ${
                  active ? "text-[#c8a84b]" : "text-white hover:text-[#c8a84b]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/visitante"
            onClick={() => setMenuOpen(false)}
            className="mt-4 py-3 px-4 bg-[#c8a84b] text-[#1a1918] text-center font-semibold rounded-md font-body"
          >
            Planejar visita
          </Link>
        </div>
      </div>
    </header>
  );
}
