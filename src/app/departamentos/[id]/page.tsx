import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDepartments, getDepartmentById, CHURCH_WHATSAPP } from "@/lib/content";
import type { DepartmentFeature } from "@/lib/content";

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const departments = await getDepartments();
  return departments.map((d) => ({ id: d.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const dept = await getDepartmentById(id);
  if (!dept) return {};
  return {
    title: dept.name,
    description: dept.description,
  };
}

// ─── Icon SVGs ────────────────────────────────────────────────────────────────

function Icon({ name }: { name: DepartmentFeature["icon"] }) {
  const paths: Record<DepartmentFeature["icon"], string> = {
    book: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    heart: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    shield: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    star: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    pray: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
    music: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
    home: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    seedling: "M12 3v1m0 16v1M4.22 4.22l.707.707m12.728 12.728l.707.707M1 12h1m18 0h1M4.22 19.78l.707-.707M18.364 5.636l.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z",
    crown: "M5 3l3 9H3l2 9h14l2-9h-5l3-9-7 4-4-4z",
  };

  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={paths[name]} />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dept = await getDepartmentById(id);
  if (!dept) notFound();

  const waUrl = `https://wa.me/${CHURCH_WHATSAPP}?text=${encodeURIComponent(dept.whatsappMessage)}`;

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[65vh] flex items-end">
        <div className="absolute inset-0">
          <Image
            src={dept.heroImage}
            alt={dept.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2924]/90 via-[#0a2924]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/50 text-xs font-body mb-6">
            <Link href="/" className="hover:text-white transition-colors">Início</Link>
            <span>/</span>
            <Link href="/departamentos" className="hover:text-white transition-colors">Departamentos</Link>
            <span>/</span>
            <span className="text-white">{dept.name}</span>
          </div>

          {dept.ageRange && (
            <span
              className="inline-block px-3 py-1 text-xs font-body font-semibold rounded-full mb-4"
              style={{ backgroundColor: dept.color, color: "#fff" }}
            >
              {dept.ageRange}
            </span>
          )}
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            {dept.name}
          </h1>
          <p className="text-xl text-white/70 font-body max-w-xl">
            {dept.tagline}
          </p>
        </div>

        {/* Accent bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ backgroundColor: dept.color }}
        />
      </section>

      {/* ── OVERVIEW ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4"
              style={{ color: dept.color }}
            >
              Quem somos
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-6">
              O que é o {dept.name}?
            </h2>
            <p className="text-[#2d7a6d] font-body text-lg leading-relaxed mb-8">
              {dept.overview}
            </p>

            {/* Leaders + Meeting info */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: dept.color + "20" }}
                >
                  <svg className="w-5 h-5" style={{ color: dept.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#2d7a6d] font-body font-semibold uppercase tracking-wider mb-1">Líderes</p>
                  <p className="text-[#0a2924] font-body font-medium">{dept.leaders}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: dept.color + "20" }}
                >
                  <svg className="w-5 h-5" style={{ color: dept.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#2d7a6d] font-body font-semibold uppercase tracking-wider mb-1">Quando</p>
                  <p className="text-[#0a2924] font-body font-medium">{dept.meetingInfo}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={dept.secondImage}
              alt={`${dept.name} — IBCL`}
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{ background: `linear-gradient(135deg, ${dept.color}, transparent)` }}
            />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-[#eafaf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p
              className="text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3"
              style={{ color: dept.color }}
            >
              Como funciona
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924]">
              O que fazemos
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dept.features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: dept.color + "18" }}
                >
                  <span style={{ color: dept.color }}>
                    <Icon name={feature.icon} />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0a2924] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#2d7a6d] font-body text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISUAL DIVIDER ── */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src={dept.image}
          alt={dept.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <blockquote className="text-center px-8">
            <p className="font-display text-2xl md:text-3xl font-bold text-white italic max-w-2xl">
              &ldquo;{dept.tagline}&rdquo;
            </p>
            <cite className="text-white/60 font-body text-sm mt-3 block not-italic">
              — {dept.name} · IBCL
            </cite>
          </blockquote>
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section className="py-24 bg-[#071d19]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <div>
            <p
              className="text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4"
              style={{ color: dept.color }}
            >
              Fale conosco
            </p>
            <h2 className="font-display text-4xl font-bold text-white mb-5">
              Quer mais informações?
            </h2>
            <p className="text-white/70 font-body text-lg leading-relaxed mb-8">
              Ficou interessado em participar do {dept.name}? Fale com a gente
              pelo WhatsApp ou deixe seus dados e entraremos em contato para te
              ajudar a dar o próximo passo.
            </p>

            {/* WhatsApp button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-xl font-body font-semibold text-white text-base transition-all hover:scale-105"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Falar pelo WhatsApp
            </a>

            <p className="mt-5 text-white/40 font-body text-sm">
              Ou preencha o formulário ao lado e entraremos em contato.
            </p>
          </div>

          {/* Right: form */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="font-display text-xl font-bold text-white mb-6">
              Deixe seu contato
            </h3>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-body font-semibold text-white/80 mb-2">
                  Nome completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-white/80 mb-2">
                  Telefone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(92) 9 9999-9999"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-white/80 mb-2">
                  Mensagem (opcional)
                </label>
                <textarea
                  rows={3}
                  placeholder={`Conte um pouco sobre você ou sua dúvida sobre o ${dept.name}...`}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 font-body font-semibold rounded-xl transition-all text-[#0a2924] hover:opacity-90"
                style={{ backgroundColor: dept.color }}
              >
                Enviar — entraremos em contato
              </button>
              <p className="text-xs text-white/30 font-body text-center">
                Seus dados são tratados com confidencialidade.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ── BACK LINK ── */}
      <div className="bg-[#eafaf8] py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href="/departamentos"
            className="inline-flex items-center gap-2 text-[#2d7a6d] hover:text-[#0a2924] font-body text-sm font-medium transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Ver todos os departamentos
          </Link>
        </div>
      </div>
    </>
  );
}
