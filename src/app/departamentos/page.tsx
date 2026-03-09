import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDepartments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Departamentos",
  description:
    "Conheça os departamentos da Igreja Batista Central Leste: Comunicação, EBD, Ação Social, Finanças, Grupos e Eventos.",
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
            Estrutura da igreja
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
            A estrutura que sustenta a missão
          </h2>
          <p className="text-[#7a7570] font-body text-lg leading-relaxed">
            Os departamentos são os bastidores da IBCL — equipes dedicadas que
            garantem o funcionamento, a transparência e o impacto da nossa
            comunidade. Cada departamento opera com responsabilidade e compromisso
            com o propósito da igreja.
          </p>
        </div>
      </section>

      {/* ── DEPARTMENTS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            {departments.map((dept, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={dept.id}
                  className={`flex flex-col lg:flex-row gap-8 items-center bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-full lg:w-80 h-56 lg:h-64 flex-shrink-0">
                    <Image
                      src={dept.image}
                      alt={dept.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-8 lg:py-10">
                    <h3 className="font-display text-2xl font-bold text-[#1a1918] mb-3">
                      {dept.name}
                    </h3>
                    <p className="text-[#7a7570] font-body leading-relaxed mb-6">
                      {dept.description}
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-2 text-sm text-[#7a7570] font-body">
                        <svg className="w-4 h-4 text-[#c8a84b] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>
                          <strong className="text-[#1a1918]">Responsável:</strong>{" "}
                          {dept.leader}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#7a7570] font-body">
                        <svg className="w-4 h-4 text-[#c8a84b] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a
                          href={`mailto:${dept.email}`}
                          className="hover:text-[#c8a84b] transition-colors"
                        >
                          {dept.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER CTA ── */}
      <section className="py-24 bg-[#c8a84b]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#1a1918] mb-5">
            Quer servir em um departamento?
          </h2>
          <p className="text-[#1a1918]/70 font-body text-lg mb-8 max-w-2xl mx-auto">
            Todos os nossos departamentos são formados por voluntários com coração
            para servir. Se você tem habilidades e quer contribuir, entre em
            contato conosco.
          </p>
          <Link
            href="/contato"
            className="inline-block px-8 py-4 bg-[#1a1918] hover:bg-[#2d2b29] text-white font-body font-semibold rounded-md transition-colors"
          >
            Quero servir
          </Link>
        </div>
      </section>
    </>
  );
}
