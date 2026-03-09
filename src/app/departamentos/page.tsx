import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDepartments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Departamentos",
  description:
    "Conheça os departamentos da Igreja Batista Central Leste: Kids, Teens, Jovem, Casais, Oração e Maturidade Cristã.",
};

export default async function DepartamentosPage() {
  const departments = await getDepartments();

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80"
            alt="Departamentos da IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1918] via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Encontre seu lugar
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Departamentos
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-[#f0ede6]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1a1918] mb-5">
            Um lugar para cada fase da vida
          </h2>
          <p className="text-[#7a7570] font-body text-lg leading-relaxed">
            Na IBCL, acreditamos que cada pessoa — em cada fase da vida — merece
            um espaço de comunhão, crescimento e serviço. Nossos departamentos
            existem para isso. Clique em cada um para conhecer mais.
          </p>
        </div>
      </section>

      {/* ── DEPARTMENTS GRID ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dept.image}
                    alt={dept.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Age badge */}
                  {dept.ageRange && (
                    <div className="absolute top-4 left-4">
                      <span
                        className="px-3 py-1 text-xs font-body font-bold text-white rounded-full"
                        style={{ backgroundColor: dept.color }}
                      >
                        {dept.ageRange}
                      </span>
                    </div>
                  )}

                  {/* Name overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {dept.name}
                    </h3>
                    <p className="text-white/70 text-xs font-body mt-1">
                      {dept.tagline}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[#7a7570] font-body text-sm leading-relaxed flex-1 mb-5">
                    {dept.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-[#7a7570] font-body">
                      <span className="font-semibold text-[#1a1918]">{dept.leaders}</span>
                      <br />
                      <span>{dept.meetingInfo}</span>
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0"
                      style={{ backgroundColor: dept.color + "20" }}
                    >
                      <svg
                        className="w-4 h-4"
                        style={{ color: dept.color }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#111110]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-5">
            Não sabe por onde começar?
          </h2>
          <p className="text-white/70 font-body text-lg mb-8">
            Venha nos visitar em um domingo e vamos te apresentar ao departamento
            certo para você.
          </p>
          <Link
            href="/visitante"
            className="inline-block px-8 py-4 bg-[#c8a84b] hover:bg-[#e2c97e] text-[#1a1918] font-body font-semibold rounded-md transition-colors"
          >
            Planejar minha visita
          </Link>
        </div>
      </section>
    </>
  );
}
