import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getMinistries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ministérios",
  description:
    "Conheça os ministérios da Igreja Batista Central Leste. Adoração, Jovens, Infantil, Mulheres, Homens e Missões.",
};

export default async function MinisteriosPage() {
  const ministries = await getMinistries();

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80"
            alt="Ministérios da IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1918] via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Serve com propósito
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Ministérios
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-[#f0ede6]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1a1918] mb-5">
            Um lugar para cada pessoa servir
          </h2>
          <p className="text-[#7a7570] font-body text-lg leading-relaxed">
            Acreditamos que cada pessoa foi criada com dons e propósito. Nossos
            ministérios existem para que você possa usar seus talentos para servir
            a Deus e às pessoas, crescendo junto com uma comunidade que te apoia.
          </p>
        </div>
      </section>

      {/* ── MINISTRIES GRID ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((ministry) => (
              <div
                key={ministry.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={ministry.image}
                    alt={ministry.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Color accent dot */}
                  <div
                    className="absolute top-4 right-4 w-3 h-3 rounded-full"
                    style={{ backgroundColor: ministry.color }}
                  />
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-bold text-[#1a1918] mb-3">
                    {ministry.name}
                  </h3>
                  <p className="text-[#7a7570] font-body text-sm leading-relaxed flex-1 mb-5">
                    {ministry.description}
                  </p>

                  {/* Details */}
                  <div className="border-t border-[#f0ede6] pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#7a7570] font-body">
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span><strong className="text-[#1a1918]">Líder:</strong> {ministry.leader}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#7a7570] font-body">
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{ministry.meetingInfo}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO JOIN ── */}
      <section className="py-24 bg-[#111110]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
            Como participar
          </p>
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Quer fazer parte de um ministério?
          </h2>
          <p className="text-white/70 font-body text-lg leading-relaxed mb-10">
            O primeiro passo é simples: venha nos visitar num domingo e conheça
            nossa comunidade. Depois, entre em contato conosco e vamos te
            apresentar ao ministério que mais combina com você.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contato"
              className="px-8 py-4 bg-[#c8a84b] hover:bg-[#e2c97e] text-[#1a1918] font-body font-semibold rounded-md transition-colors"
            >
              Entrar em contato
            </Link>
            <Link
              href="/visitante"
              className="px-8 py-4 border border-white/30 hover:border-white text-white font-body font-semibold rounded-md transition-colors"
            >
              Planejar minha visita
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
