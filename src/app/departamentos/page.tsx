import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDepartments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Departamentos",
  description:
    "Conheça os departamentos da Igreja Batista Central Leste: IBCL Kids, Teens, Jovem, Casais, Grupos de Oração e Maturidade Cristã.",
};

export default async function DepartamentosPage() {
  const departments = await getDepartments();

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=1920&q=80"
            alt="Departamentos da IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071d19] via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Encontre seu lugar
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Departamentos
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-[#071d19]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
            Para cada fase, um lugar na IBCL
          </h2>
          <p className="text-white/60 font-body text-lg leading-relaxed">
            Nossos departamentos foram pensados para acompanhar cada momento da
            vida — da infância à maturidade. Em cada um, você encontra líderes
            comprometidos, comunidade genuína e a Palavra de Deus como fundamento.
          </p>
        </div>
      </section>

      {/* ── DEPARTMENTS GRID ── */}
      <section className="py-24 bg-[#eafaf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={dept.heroImage}
                    alt={dept.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Color accent bar */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1"
                    style={{ backgroundColor: dept.color }}
                  />

                  {/* Age badge */}
                  {dept.ageRange && (
                    <span
                      className="absolute top-4 left-4 px-3 py-1 text-xs font-body font-semibold text-white rounded-full"
                      style={{ backgroundColor: dept.color }}
                    >
                      {dept.ageRange}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-bold text-[#0a2924] mb-1 group-hover:text-[#32cdb6] transition-colors">
                    {dept.name}
                  </h3>
                  <p
                    className="text-xs font-body font-semibold uppercase tracking-wider mb-3"
                    style={{ color: dept.color }}
                  >
                    {dept.tagline}
                  </p>
                  <p className="text-[#2d7a6d] font-body text-sm leading-relaxed flex-1 mb-5">
                    {dept.description}
                  </p>

                  {/* Footer row */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#eafaf8]">
                    <div>
                      <p className="text-xs text-[#2d7a6d] font-body">
                        <span className="font-semibold text-[#0a2924]">Líderes:</span>{" "}
                        {dept.leaders}
                      </p>
                      <p className="text-xs text-[#2d7a6d] font-body mt-0.5">
                        {dept.meetingInfo}
                      </p>
                    </div>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-3 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: dept.color + "20" }}
                    >
                      <svg
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        style={{ color: dept.color }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#32cdb6]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#071d19] mb-4">
            Não sabe por onde começar?
          </h2>
          <p className="text-[#071d19]/70 font-body mb-8 text-lg">
            Venha nos visitar num domingo e a gente te apresenta pessoalmente ao
            departamento certo para você.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/visitante"
              className="px-8 py-4 bg-[#071d19] hover:bg-[#145249] text-white font-body font-semibold rounded-md transition-colors"
            >
              Planejar minha visita
            </Link>
            <Link
              href="/contato"
              className="px-8 py-4 border-2 border-[#071d19]/30 hover:border-[#071d19] text-[#071d19] font-body font-semibold rounded-md transition-colors"
            >
              Falar com a gente
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
