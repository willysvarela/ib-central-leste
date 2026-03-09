import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getMinistries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ministérios",
  description: "Ministérios da Igreja Batista Central Leste: Adoração, Mulheres, Homens e Missões. Encontre seu lugar para servir.",
};

export default async function MinisteriosPage() {
  const ministries = await getMinistries();
  return (
    <>
      {/* ── HEADER ── */}
      <section className="pt-32 pb-16 border-b border-[#d6f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body mb-6">
            <Link href="/" className="hover:text-[#0a2924] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[#0a2924]">Ministérios</span>
          </nav>
          <div className="max-w-2xl">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Serve com propósito
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#0a2924] mb-5">
              Ministérios
            </h1>
            <p className="text-lg text-[#2d7a6d] font-body leading-relaxed">
              Cada pessoa foi criada com dons e propósito. Nossos ministérios
              existem para que você use os seus talentos a serviço de Deus e das pessoas.
            </p>
          </div>
        </div>
      </section>

      {/* ── GRID ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {ministries.map((ministry, idx) => {
              const isLarge = idx === 0;
              return (
                <article
                  key={ministry.id}
                  className={`group bg-white rounded-2xl border border-[#d6f5f0] overflow-hidden hover:border-[#84e1d3] hover:shadow-lg transition-all ${isLarge ? "md:col-span-2 grid md:grid-cols-2" : ""}`}
                >
                  <div className={`relative overflow-hidden ${isLarge ? "h-64 md:h-auto" : "h-52"}`}>
                    <Image
                      src={ministry.image}
                      alt={ministry.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute top-4 left-4 w-2.5 h-2.5 rounded-full ring-2 ring-white"
                      style={{ backgroundColor: ministry.color }}
                    />
                  </div>
                  <div className="p-8">
                    <h2 className="font-display text-2xl font-bold text-[#0a2924] mb-3">
                      {ministry.name}
                    </h2>
                    <p className="text-[#2d7a6d] font-body text-sm leading-relaxed mb-6">
                      {ministry.description}
                    </p>
                    <div className="flex flex-col gap-2 pt-4 border-t border-[#eafaf8]">
                      <div className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body">
                        <svg className="w-3.5 h-3.5 flex-shrink-0 text-[#32cdb6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span><strong className="text-[#0a2924]">Líder:</strong> {ministry.leader}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body">
                        <svg className="w-3.5 h-3.5 flex-shrink-0 text-[#32cdb6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{ministry.meetingInfo}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#eafaf8] border-t border-[#d6f5f0]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-4">
            Quer participar de um ministério?
          </h2>
          <p className="text-[#2d7a6d] font-body mb-8">
            Comece visitando a gente num domingo. Depois vamos te apresentar ao
            ministério que mais combina com você.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contato" className="px-8 py-3.5 bg-[#32cdb6] hover:bg-[#28a492] text-white font-body font-semibold rounded-xl transition-colors">
              Entrar em contato
            </Link>
            <Link href="/departamentos" className="px-8 py-3.5 border border-[#adebe2] hover:border-[#32cdb6] text-[#0a2924] font-body font-medium rounded-xl transition-colors">
              Ver departamentos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
