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
            src="https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=1920&q=80"
            alt="Departamentos da IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1918] via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Faça parte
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
            Uma comunidade para cada fase da vida
          </h2>
          <p className="text-[#7a7570] font-body text-lg leading-relaxed">
            Na IBCL, cada fase da vida tem um lugar especial. Nossos departamentos
            são comunidades pensadas para acolher, discipular e conectar pessoas
            com outras que vivem o mesmo momento — das crianças aos mais experientes
            na fé.
          </p>
        </div>
      </section>

      {/* ── DEPARTMENTS GRID ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => {
              const cardContent = (
                <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={dept.image}
                      alt={dept.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    {dept.ageRange && (
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-[#c8a84b] text-[#1a1918] text-xs font-body font-semibold rounded-full">
                          {dept.ageRange}
                        </span>
                      </div>
                    )}
                    {dept.pageLink && (
                      <div className="absolute top-4 right-4">
                        <span className="px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-body font-semibold rounded-full border border-white/30">
                          Ver mais →
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold text-[#1a1918] mb-3">
                      {dept.name}
                    </h3>
                    <p className="text-[#7a7570] font-body text-sm leading-relaxed flex-1 mb-5">
                      {dept.description}
                    </p>

                    <div className="border-t border-[#f0ede6] pt-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#7a7570] font-body">
                        <svg className="w-3.5 h-3.5 text-[#c8a84b] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span><strong className="text-[#1a1918]">Líderes:</strong> {dept.leaders}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#7a7570] font-body">
                        <svg className="w-3.5 h-3.5 text-[#c8a84b] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{dept.meetingInfo}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );

              return dept.pageLink ? (
                <Link key={dept.id} href={dept.pageLink} className="flex flex-col">
                  {cardContent}
                </Link>
              ) : (
                <div key={dept.id} className="flex flex-col">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[#111110]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
            Próximo passo
          </p>
          <h2 className="font-display text-4xl font-bold text-white mb-6">
            Encontre seu lugar na IBCL
          </h2>
          <p className="text-white/70 font-body text-lg leading-relaxed mb-10">
            Venha nos visitar num domingo e conheça pessoalmente cada departamento.
            Nossa equipe vai te ajudar a encontrar o grupo ideal para você.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/visitante"
              className="px-8 py-4 bg-[#c8a84b] hover:bg-[#e2c97e] text-[#1a1918] font-body font-semibold rounded-md transition-colors"
            >
              Planejar minha visita
            </Link>
            <Link
              href="/contato"
              className="px-8 py-4 border border-white/30 hover:border-white text-white font-body font-semibold rounded-md transition-colors"
            >
              Falar com a gente
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
