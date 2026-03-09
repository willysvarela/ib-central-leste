import Image from "next/image";
import Link from "next/link";
import {
  getUpcomingEvents,
  getFeaturedSermons,
  getChurchInfo,
  getDepartments,
} from "@/lib/content";

export default async function HomePage() {
  const [church, sermons, departments] = await Promise.all([
    getChurchInfo(),
    getFeaturedSermons(),
    getDepartments(),
  ]);

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          HERO — split layout, white background
      ───────────────────────────────────────────────────────────── */}
      <section className="pt-28 lg:pt-36 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#eafaf8] text-[#28a492] text-xs font-body font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#32cdb6] inline-block" />
                Manaus · Zona Leste · Desde 2004
              </span>

              <h1 className="font-display text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-[#0a2924] leading-tight mb-6">
                Uma comunidade de fé na{" "}
                <span className="text-[#32cdb6]">Zona Leste</span>{" "}
                de Manaus
              </h1>

              <p className="text-lg text-[#2d7a6d] font-body leading-relaxed mb-8 max-w-lg">
                A Igreja Batista Central Leste é um lugar de acolhimento, amizade
                e crescimento na fé. Seja você novo na cidade ou buscando uma
                comunidade — você é bem-vindo.
              </p>

              {/* Service times — prominent for SEO */}
              <div className="bg-[#eafaf8] rounded-2xl p-5 mb-8 border border-[#d6f5f0]">
                <p className="text-xs font-body font-bold uppercase tracking-widest text-[#28a492] mb-3">
                  Horários dos cultos
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {church.services.map((s) => (
                    <div key={s.day} className="text-center">
                      <p className="text-sm font-display font-bold text-[#0a2924]">{s.day}</p>
                      <p className="text-xs text-[#28a492] font-body mt-0.5">{s.times.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/visitante"
                  className="px-6 py-3.5 bg-[#32cdb6] hover:bg-[#28a492] text-white font-body font-semibold rounded-xl transition-colors text-sm"
                >
                  Planejar minha visita →
                </Link>
                <a
                  href={church.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 border border-[#adebe2] hover:border-[#32cdb6] text-[#0a2924] font-body font-medium rounded-xl transition-colors text-sm"
                >
                  Como chegar
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative h-[480px] lg:h-[560px] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=85"
                  alt="Comunidade da Igreja Batista Central Leste reunida em culto"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating address card */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-5 border border-[#eafaf8] max-w-[220px]">
                <p className="text-xs font-body font-bold uppercase tracking-widest text-[#32cdb6] mb-2">
                  Endereço
                </p>
                <address className="not-italic text-sm text-[#0a2924] font-body leading-snug">
                  Av. Cosme Ferreira, 2690<br />
                  Aleixo · Manaus, AM
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave / fade into next section */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-[#d6f5f0] to-transparent" />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          STATS
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "20+", label: "Anos servindo Manaus" },
              { value: "6", label: "Departamentos ativos" },
              { value: "2×", label: "Cultos todo domingo" },
              { value: "2004", label: "Ano de fundação" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl md:text-5xl font-bold text-[#32cdb6] mb-1">
                  {s.value}
                </p>
                <p className="text-sm text-[#2d7a6d] font-body">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          PRIMEIRA VISITA — the most important section for SEO target
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#eafaf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-4">
              Primeira vez visitando uma igreja?
            </h2>
            <p className="text-[#2d7a6d] font-body text-lg max-w-2xl mx-auto">
              Sem formalidades, sem pressão. A IBCL é um lugar aberto a todos —
              independente da sua história ou do seu momento de vida.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                emoji: "🎵",
                title: "Louvor",
                body: "Abrimos com música — contemporânea e tradicional. Um momento de celebração e encontro com Deus.",
              },
              {
                emoji: "📖",
                title: "Palavra",
                body: "Pregação bíblica prática, aplicada à vida real. Sem jargão, direto ao ponto.",
              },
              {
                emoji: "☕",
                title: "Comunhão",
                body: "Após o culto, tomamos um café e nos conhecemos melhor. Esse é um dos momentos mais especiais.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 border border-[#d6f5f0] hover:border-[#84e1d3] hover:shadow-sm transition-all"
              >
                <span className="text-4xl block mb-4">{item.emoji}</span>
                <h3 className="font-display text-xl font-bold text-[#0a2924] mb-2">{item.title}</h3>
                <p className="text-sm text-[#2d7a6d] font-body leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/visitante"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0a2924] hover:bg-[#145249] text-white font-body font-semibold rounded-xl transition-colors"
            >
              Planejar minha primeira visita
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SOBRE
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="h-[420px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=900&q=85"
                alt="Membros da IBCL em comunhão"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#32cdb6] rounded-2xl px-7 py-5 text-white shadow-xl">
              <p className="font-display text-3xl font-bold">+20</p>
              <p className="text-xs font-body font-semibold uppercase tracking-wide opacity-90">anos de história</p>
            </div>
          </div>

          <div>
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Sobre a IBCL
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0a2924] mb-6 leading-tight">
              Servindo a Zona Leste de Manaus desde 2004
            </h2>
            <p className="text-[#2d7a6d] font-body text-base leading-relaxed mb-4">
              A Igreja Batista Central Leste nasceu do sonho de ser uma comunidade
              de fé genuína na Zona Leste de Manaus. Em dois décadas, crescemos em
              número e em impacto — mas nosso coração continua o mesmo: proclamar
              o Evangelho e fazer discípulos.
            </p>
            <p className="text-[#2d7a6d] font-body text-base leading-relaxed mb-8">
              Temos ministérios para crianças, adolescentes, jovens, casais e mais.
              Grupos de oração espalhados pelos bairros de Manaus. E um domingo que
              você vai querer repetir.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/visitante#historia"
                className="inline-flex items-center gap-2 text-[#0a2924] font-body font-semibold text-sm hover:text-[#32cdb6] transition-colors group"
              >
                Nossa história
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/ministerios"
                className="inline-flex items-center gap-2 text-[#32cdb6] font-body font-semibold text-sm hover:text-[#28a492] transition-colors group"
              >
                Ver ministérios
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          DEPARTAMENTOS — para quem
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#eafaf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-3">
                Comunidade
              </p>
              <h2 className="font-display text-4xl font-bold text-[#0a2924]">
                Tem um lugar para você
              </h2>
            </div>
            <Link href="/departamentos" className="text-sm text-[#2d7a6d] hover:text-[#0a2924] font-body transition-colors whitespace-nowrap">
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/departamentos/${dept.id}`}
                className="bg-white rounded-2xl p-5 text-center hover:shadow-md transition-all group border border-transparent hover:border-[#adebe2]"
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-display font-bold text-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: dept.color }}
                >
                  {dept.name.slice(0, 1)}
                </div>
                <p className="font-body font-semibold text-sm text-[#0a2924] leading-tight">{dept.name}</p>
                {dept.ageRange && (
                  <p className="text-xs text-[#2d7a6d] font-body mt-1">{dept.ageRange}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SERMONS
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-3">
                Pregações
              </p>
              <h2 className="font-display text-4xl font-bold text-[#0a2924]">
                Últimas mensagens
              </h2>
            </div>
            <a
              href={church.socials.find((s) => s.platform === "youtube")?.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#2d7a6d] hover:text-[#0a2924] font-body transition-colors whitespace-nowrap"
            >
              Ver canal no YouTube →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sermons.map((sermon) => (
              <a
                key={sermon.id}
                href={sermon.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#d6f5f0] rounded-2xl overflow-hidden hover:border-[#84e1d3] hover:shadow-md transition-all"
              >
                <div className="relative h-48 overflow-hidden bg-[#eafaf8]">
                  <Image
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#0a2924] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#32cdb6] font-body font-semibold mb-1">{sermon.series}</p>
                  <h3 className="font-display text-base font-bold text-[#0a2924] mb-2 leading-snug">
                    {sermon.title}
                  </h3>
                  <p className="text-xs text-[#2d7a6d] font-body">
                    {sermon.speaker} · {sermon.date} · {sermon.duration}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          LOCATION / CONTACT CTA — SEO goldmine
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0a2924]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Venha nos visitar
            </p>
            <h2 className="font-display text-4xl font-bold text-white mb-6">
              Nos domingos às 8h e às 19h
            </h2>
            <p className="text-white/70 font-body leading-relaxed mb-8">
              Estamos na Av. Cosme Ferreira, 2690 — bairro Aleixo, Zona Leste de
              Manaus. Fácil acesso, estacionamento disponível. Venha como você é.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: "📍", label: "Endereço", value: "Av. Cosme Ferreira, 2690 — Aleixo, Manaus/AM" },
                { icon: "🕗", label: "Domingos", value: "8h00 e 19h00" },
                { icon: "🕗", label: "Quarta e Sábado", value: "19h30" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-xs text-white/50 font-body uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm text-white font-body font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={church.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-xl transition-colors text-sm"
              >
                Abrir no Maps
              </a>
              <Link
                href="/contato"
                className="px-6 py-3 border border-white/20 hover:border-white/40 text-white font-body font-medium rounded-xl transition-colors text-sm"
              >
                Falar com a gente
              </Link>
            </div>
          </div>

          {/* Map embed placeholder styled */}
          <div className="relative h-80 rounded-2xl overflow-hidden border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.1!2d-59.99!3d-3.09!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sIgreja+Batista+Central+Leste!5e0!3m2!1spt-BR!2sbr!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização IBCL"
            />
          </div>
        </div>
      </section>
    </>
  );
}
