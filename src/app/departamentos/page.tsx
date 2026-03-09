import type { Metadata } from "next";
import Link from "next/link";
import { getDepartments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Departamentos",
  description: "Departamentos da IBCL: Kids, Teens, Jovem, Casais, Grupos de Oração e Maturidade Cristã. Encontre seu grupo.",
};

export default async function DepartamentosPage() {
  const departments = await getDepartments();
  return (
    <>
      {/* ── HEADER ── */}
      <section className="pt-32 pb-16 border-b border-[#d6f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body mb-6">
            <Link href="/" className="hover:text-[#0a2924] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[#0a2924]">Departamentos</span>
          </nav>
          <div className="max-w-2xl">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Nossa comunidade
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#0a2924] mb-5">
              Departamentos
            </h1>
            <p className="text-lg text-[#2d7a6d] font-body leading-relaxed">
              Da criança ao idoso, a IBCL tem espaço para todos crescerem juntos em fé.
              Cada departamento é uma comunidade dentro da comunidade.
            </p>
          </div>
        </div>
      </section>

      {/* ── DEPARTMENTS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.id}`}
                className="group bg-white border border-[#d6f5f0] rounded-2xl p-7 hover:border-[#84e1d3] hover:shadow-md transition-all flex flex-col"
              >
                {/* Color accent top bar */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 text-white font-display font-bold text-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: dept.color }}
                >
                  {dept.name.replace("IBCL ", "").slice(0, 1)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="font-display text-xl font-bold text-[#0a2924] leading-tight">
                      {dept.name}
                    </h2>
                    {dept.ageRange && (
                      <span
                        className="text-xs font-body font-semibold px-2 py-0.5 rounded-full flex-shrink-0 mt-1"
                        style={{ backgroundColor: dept.color + "18", color: dept.color }}
                      >
                        {dept.ageRange}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#2d7a6d] font-body italic mb-4">
                    &ldquo;{dept.tagline}&rdquo;
                  </p>
                  <p className="text-sm text-[#2d7a6d] font-body leading-relaxed mb-5 line-clamp-3">
                    {dept.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#eafaf8] flex items-center justify-between">
                  <div className="text-xs text-[#2d7a6d] font-body">
                    <span className="text-[#0a2924] font-semibold">{dept.leaders}</span>
                    <span className="mx-1 text-[#adebe2]">·</span>
                    <span>{dept.meetingInfo}</span>
                  </div>
                  <svg
                    className="w-4 h-4 text-[#32cdb6] group-hover:translate-x-1 transition-transform flex-shrink-0"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#eafaf8] border-t border-[#d6f5f0]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-4">
            Não sabe por onde começar?
          </h2>
          <p className="text-[#2d7a6d] font-body mb-8">
            Venha nos visitar num domingo e vamos te apresentar ao grupo certo para você.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/visitante" className="px-8 py-3.5 bg-[#32cdb6] hover:bg-[#28a492] text-white font-body font-semibold rounded-xl transition-colors">
              Planejar visita
            </Link>
            <Link href="/contato" className="px-8 py-3.5 border border-[#adebe2] hover:border-[#32cdb6] text-[#0a2924] font-body font-medium rounded-xl transition-colors">
              Falar com a gente
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
