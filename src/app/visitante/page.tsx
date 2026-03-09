import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getChurchInfo, getVisitorFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Planeje sua Visita",
  description:
    "Primeira vez na IBCL? Saiba o que esperar, horários de culto, como chegar e outras informações para sua visita.",
};

export default async function VisitantePage() {
  const [church, faqs] = await Promise.all([getChurchInfo(), getVisitorFaqs()]);

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=1920&q=80"
            alt="Comunidade IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2924] via-black/50 to-black/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Primeira visita
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Planeje sua visita
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-[#0a2924]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
            Você é bem-vindo exatamente como é
          </h2>
          <p className="text-white/70 font-body text-lg leading-relaxed">
            Seja qual for sua história, sua busca ou seu momento de vida — a IBCL
            é um lugar de acolhimento. Não há pressão, não há código de vestimenta,
            não há formalidades. Venha como você é.
          </p>
        </div>
      </section>

      {/* ── O QUE ESPERAR ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
              Sua primeira vez
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924]">
              O que esperar
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                ),
                title: "Louvor",
                description:
                  "Abrimos com um tempo de louvor com músicas contemporâneas e tradicionais. Nossa equipe de adoração prepara uma atmosfera acolhedora para todos.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                ),
                title: "Palavra",
                description:
                  "A pregação da Bíblia é o coração do nosso culto. Mensagens práticas, fundamentadas na Escritura, aplicadas à vida real. Em torno de 40 minutos.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                ),
                title: "Comunhão",
                description:
                  "Após o culto, ficamos para tomar um café, conversar e nos conhecer melhor. Esse é um dos momentos mais especiais da nossa semana.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 bg-[#eafaf8] rounded-2xl">
                <div className="w-14 h-14 rounded-full bg-[#32cdb6]/20 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-7 h-7 text-[#32cdb6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0a2924] mb-3">{item.title}</h3>
                <p className="text-[#2d7a6d] font-body leading-relaxed text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HORÁRIOS + ENDEREÇO ── */}
      <section className="py-24 bg-[#071d19]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16">
          {/* Horários */}
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Quando
            </p>
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              Horários dos cultos
            </h2>
            <div className="space-y-4">
              {church.services.map((s) => (
                <div
                  key={s.day}
                  className="flex items-center justify-between py-4 border-b border-white/10"
                >
                  <span className="font-display text-lg font-semibold text-white">{s.day}</span>
                  <span className="font-body text-[#32cdb6] font-medium">
                    {s.times.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-white/70 font-body leading-relaxed">
                <span className="text-white font-semibold">📡 Também online:</span>{" "}
                Todos os cultos são transmitidos ao vivo pelo YouTube e Facebook. Acesse{" "}
                <a
                  href="https://youtube.com/@ibcentralleste"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#32cdb6] hover:underline"
                >
                  @ibcentralleste
                </a>{" "}
                para assistir.
              </p>
            </div>
          </div>

          {/* Endereço */}
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Onde
            </p>
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              Como chegar
            </h2>
            <address className="not-italic text-white/80 font-body text-lg leading-relaxed mb-6">
              {church.address}
              <br />
              {church.city}
              <br />
              <span className="text-white/50 text-sm">{church.cep}</span>
            </address>
            <div className="space-y-3 mb-8">
              {[
                "Estacionamento gratuito disponível",
                "Acessível para cadeirantes",
                "Segurança no estacionamento",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-white/70 font-body text-sm">
                  <svg className="w-4 h-4 text-[#32cdb6] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <a
              href={church.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-md transition-colors"
            >
              Abrir no Google Maps
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── NOSSA HISTÓRIA ── */}
      <section id="historia" className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[420px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1477420040000-5f0eb7b17b87?auto=format&fit=crop&w=800&q=80"
              alt="Igreja Batista Central Leste"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Nossa história
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-6">
              Plantada em 2004, crescendo até hoje
            </h2>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-4">
              A Igreja Batista Central Leste nasceu com um sonho simples: ser uma
              comunidade de fé genuína na Zona Leste de Manaus. Em 2004, um pequeno
              grupo de famílias se reuniu com o propósito de viver o Evangelho de
              forma prática e transformadora.
            </p>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-4">
              Ao longo dos anos, a IBCL cresceu em número e em impacto. Hoje temos
              ministérios para todas as idades, grupos de células em vários bairros
              e ações sociais que alcançam centenas de famílias em Manaus.
            </p>
            <p className="text-[#2d7a6d] font-body leading-relaxed">
              Nossa missão continua a mesma: proclamar o Evangelho de Jesus Cristo
              e fazer discípulos que transformam sua cidade.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-[#eafaf8]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
              Dúvidas frequentes
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924]">
              Perguntas e respostas
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="bg-white rounded-xl p-6 group cursor-pointer"
              >
                <summary className="font-display text-base font-bold text-[#0a2924] list-none flex items-center justify-between gap-4">
                  {faq.question}
                  <svg
                    className="w-5 h-5 text-[#32cdb6] flex-shrink-0 group-open:rotate-180 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-[#2d7a6d] font-body leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#32cdb6]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-4">
            Pronto para nos visitar?
          </h2>
          <p className="text-[#0a2924]/70 font-body mb-8">
            Tem mais alguma dúvida? Nossa equipe vai adorar te responder.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contato"
              className="px-8 py-4 bg-[#0a2924] hover:bg-[#145249] text-white font-body font-semibold rounded-md transition-colors"
            >
              Falar com a gente
            </Link>
            <Link
              href="/ministerios"
              className="px-8 py-4 border-2 border-[#0a2924]/30 hover:border-[#0a2924] text-[#0a2924] font-body font-semibold rounded-md transition-colors"
            >
              Ver ministérios
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
