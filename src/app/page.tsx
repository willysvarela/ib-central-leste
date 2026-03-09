import Image from "next/image";
import Link from "next/link";
import {
  getHeroSlides,
  getUpcomingEvents,
  getFeaturedSermons,
  getChurchInfo,
} from "@/lib/content";

export default async function HomePage() {
  const [slides, events, sermons, church] = await Promise.all([
    getHeroSlides(),
    getUpcomingEvents(),
    getFeaturedSermons(),
    getChurchInfo(),
  ]);

  const hero = slides[0];

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <Image
            src={hero.image}
            alt="Culto na IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-48">
          <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-6">
            Igreja Batista Central Leste · Manaus, AM
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-3xl leading-tight mb-6 text-balance">
            {hero.headline}
          </h1>
          <p className="text-lg text-white/80 font-body max-w-xl leading-relaxed mb-10">
            {hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/visitante"
              className="px-8 py-4 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-md transition-all duration-200 text-base"
            >
              Planejar minha visita
            </Link>
            <a
              href={church.socials.find((s) => s.platform === "youtube")?.href ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/30 hover:border-white text-white font-body font-semibold rounded-md transition-all duration-200 text-base backdrop-blur-sm"
            >
              Assistir online
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── SERVICE TIMES STRIP ── */}
      <section className="bg-[#32cdb6]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
          {church.services.map((s) => (
            <div key={s.day} className="flex items-center gap-3 text-[#0a2924] font-body">
              <svg className="w-4 h-4 opacity-60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">{s.day}</span>
              <span className="opacity-70">·</span>
              <span>{s.times.join(" e ")}</span>
            </div>
          ))}
          <Link
            href="/visitante"
            className="ml-4 px-5 py-2 bg-[#0a2924] text-white text-sm font-body font-semibold rounded-md hover:bg-[#145249] transition-colors"
          >
            Como chegar
          </Link>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Sobre nós
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0a2924] mb-6 text-balance">
              Mais de 20 anos servindo a Zona Leste de Manaus
            </h2>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-5 text-lg">
              Somos uma comunidade que acredita que a Palavra de Deus transforma
              vidas. Desde 2004, a Igreja Batista Central Leste tem sido um ponto
              de fé, esperança e amizade para famílias de toda a Zona Leste de
              Manaus.
            </p>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-8">
              Seja você alguém buscando fé pela primeira vez, ou um cristão que
              quer crescer — aqui você encontra um lugar para pertencer, aprender
              e servir.
            </p>
            <div className="flex gap-8 mb-10">
              {[
                { num: "20+", label: "Anos de história" },
                { num: "6", label: "Ministérios ativos" },
                { num: "Domingo", label: "8h e 19h" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-bold text-[#32cdb6]">
                    {stat.num}
                  </p>
                  <p className="text-sm text-[#2d7a6d] font-body mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/visitante"
              className="inline-flex items-center gap-2 text-[#0a2924] font-body font-semibold hover:text-[#32cdb6] transition-colors group"
            >
              Saiba mais sobre a nossa história
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          <div className="relative">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=800&q=80"
                alt="Comunidade da IBCL"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#32cdb6] rounded-2xl p-6 shadow-xl">
              <p className="font-display text-4xl font-bold text-[#0a2924]">+20</p>
              <p className="text-xs text-[#0a2924] font-body font-semibold uppercase tracking-wide mt-1">
                anos de história
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="py-24 bg-[#eafaf8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
                Agenda
              </p>
              <h2 className="font-display text-4xl font-bold text-[#0a2924]">
                Próximos eventos
              </h2>
            </div>
            <Link
              href="/contato"
              className="text-sm text-[#2d7a6d] hover:text-[#0a2924] font-body font-medium transition-colors whitespace-nowrap"
            >
              Ver todos →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-[#32cdb6] text-[#0a2924] text-xs font-body font-semibold rounded-full">
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#0a2924] mb-2">
                    {event.title}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-xs text-[#2d7a6d] font-body flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {event.date}
                    </p>
                    <p className="text-xs text-[#2d7a6d] font-body flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {event.time} · {event.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SERMON ── */}
      <section className="py-24 bg-[#071d19]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
                Pregações
              </p>
              <h2 className="font-display text-4xl font-bold text-white">
                Últimas mensagens
              </h2>
            </div>
            <a
              href={church.socials.find((s) => s.platform === "youtube")?.href ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#2d7a6d] hover:text-white font-body font-medium transition-colors whitespace-nowrap"
            >
              Ver todas no YouTube →
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {sermons.map((sermon, idx) => (
              <a
                key={sermon.id}
                href={sermon.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative rounded-xl overflow-hidden ${idx === 0 ? "md:col-span-1" : ""}`}
              >
                <div className="relative h-56">
                  <Image
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-[#32cdb6] flex items-center justify-center">
                      <svg className="w-6 h-6 text-[#0a2924] ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[#32cdb6] text-xs font-body font-semibold uppercase tracking-wider mb-1">
                      {sermon.series}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white leading-tight">
                      {sermon.title}
                    </h3>
                    <p className="text-white/60 text-xs font-body mt-1">
                      {sermon.speaker} · {sermon.date} · {sermon.duration}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1920&q=80"
            alt="Comunidade IBCL"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0a2924]/85" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
            Venha nos conhecer
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
            Você é sempre bem-vindo aqui
          </h2>
          <p className="text-white/70 font-body text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Não importa quem você é ou de onde vem. A IBCL é um lugar de
            acolhimento, comunhão e propósito. Venha nos visitar no próximo domingo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/visitante"
              className="px-8 py-4 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-md transition-all duration-200 text-base"
            >
              Planejar minha visita
            </Link>
            <Link
              href="/contato"
              className="px-8 py-4 border border-white/30 hover:border-white text-white font-body font-semibold rounded-md transition-all duration-200 text-base"
            >
              Falar com a igreja
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
