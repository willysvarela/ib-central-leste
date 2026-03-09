import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getChurchInfo, getVisitorFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Planeje sua Visita",
  description:
    "Primeira vez na IBCL? Veja o que esperar, horários dos cultos, endereço e como é o nosso ambiente. Igreja Batista na Zona Leste de Manaus — Av. Cosme Ferreira, 2690.",
};

export default async function VisitantePage() {
  const [church, faqs] = await Promise.all([getChurchInfo(), getVisitorFaqs()]);

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="pt-32 pb-16 border-b border-[#d6f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body mb-6">
            <Link href="/" className="hover:text-[#0a2924] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[#0a2924]">Visitante</span>
          </nav>
          <div className="max-w-2xl">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Primeira visita
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#0a2924] mb-5">
              Você é bem-vindo<br />exatamente como é
            </h1>
            <p className="text-lg text-[#2d7a6d] font-body leading-relaxed">
              Sem código de vestimenta. Sem obrigações. Só venha. A IBCL é um lugar
              de acolhimento para qualquer pessoa — seja qual for sua história.
            </p>
          </div>
        </div>
      </section>

      {/* ── O QUE ESPERAR ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Sua primeira vez
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-6">
              O que esperar no culto
            </h2>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-10">
              Nossos cultos duram aproximadamente 1h30 e são momentos de
              celebração, aprendizado e comunhão. Não há roteiro rígido — é um
              encontro genuíno.
            </p>

            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Chegada e acolhida",
                  body: "Nossa equipe de recepção te dá as boas-vindas. Se for a primeira vez, se apresente — adoramos conhecer pessoas novas.",
                },
                {
                  step: "02",
                  title: "Louvor",
                  body: "Abrimos com um tempo de adoração a Deus. Músicas contemporâneas e tradicionais, em um ambiente de celebração.",
                },
                {
                  step: "03",
                  title: "Palavra",
                  body: "Pregação bíblica de aproximadamente 40 minutos. Prática, aplicada à vida real, sem linguagem complicada.",
                },
                {
                  step: "04",
                  title: "Comunhão",
                  body: "Após o culto, a maioria fica para tomar um café e conversar. Esse momento informal é um dos mais ricos da semana.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5">
                  <span className="font-display text-3xl font-bold text-[#adebe2] leading-none flex-shrink-0 w-10">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0a2924] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#2d7a6d] font-body leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sticky top-28 space-y-5">
            {/* Service times card */}
            <div className="bg-[#0a2924] rounded-2xl p-7 text-white">
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-5">
                Próximos cultos
              </p>
              {church.services.map((s) => (
                <div key={s.day} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                  <span className="font-body font-semibold text-white">{s.day}</span>
                  <span className="font-body text-[#32cdb6] font-medium">{s.times.join(" · ")}</span>
                </div>
              ))}
              <Link
                href="/contato"
                className="mt-6 block text-center py-3 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-xl transition-colors text-sm"
              >
                Tenho dúvidas — falar com a gente
              </Link>
            </div>

            {/* Address card */}
            <div className="bg-[#eafaf8] rounded-2xl p-7 border border-[#d6f5f0]">
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
                Como chegar
              </p>
              <address className="not-italic text-[#0a2924] font-body font-medium mb-4">
                Av. Cosme Ferreira, 2690<br />
                Aleixo · Manaus, AM<br />
                <span className="text-[#2d7a6d] text-sm">CEP 69.085-000</span>
              </address>
              <ul className="space-y-1.5 text-sm text-[#2d7a6d] font-body mb-5">
                {["Estacionamento gratuito", "Acessível para cadeirantes", "Segurança no local"].map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-[#32cdb6] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {i}
                  </li>
                ))}
              </ul>
              <a
                href={church.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#32cdb6] hover:text-[#28a492] font-body font-semibold transition-colors"
              >
                Abrir no Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HISTÓRIA ── */}
      <section id="historia" className="py-24 bg-[#eafaf8] border-y border-[#d6f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="h-[400px] relative rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1477420040000-5f0eb7b17b87?auto=format&fit=crop&w=900&q=85"
              alt="Igreja Batista Central Leste — Manaus"
              fill className="object-cover"
            />
          </div>
          <div>
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">Nossa história</p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-5">
              Plantada em 2004, crescendo até hoje
            </h2>
            <p className="text-[#2d7a6d] font-body leading-relaxed mb-4">
              A IBCL nasceu de um grupo de famílias com um sonho: ser uma comunidade
              cristã genuína na Zona Leste de Manaus. Em mais de 20 anos de história,
              crescemos em número, em impacto e em fé.
            </p>
            <p className="text-[#2d7a6d] font-body leading-relaxed">
              Hoje temos ministérios para todas as idades, grupos de oração em
              vários bairros da cidade e uma presença ativa na comunidade local.
              A missão continua a mesma: proclamar o Evangelho e fazer discípulos.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-3">
              Dúvidas frequentes
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924]">
              Perguntas e respostas
            </h2>
          </div>
          <div className="divide-y divide-[#eafaf8]">
            {faqs.map((faq, i) => (
              <details key={i} className="group py-5 cursor-pointer">
                <summary className="flex items-center justify-between gap-4 font-display font-bold text-[#0a2924] list-none text-base hover:text-[#32cdb6] transition-colors">
                  {faq.question}
                  <svg className="w-5 h-5 text-[#32cdb6] flex-shrink-0 group-open:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </summary>
                <p className="mt-4 text-[#2d7a6d] font-body text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#eafaf8] border-t border-[#d6f5f0]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-4">
            Ainda com dúvidas?
          </h2>
          <p className="text-[#2d7a6d] font-body mb-8">
            Nossa equipe responde rápido. Pode mandar mensagem.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contato" className="px-8 py-3.5 bg-[#32cdb6] hover:bg-[#28a492] text-white font-body font-semibold rounded-xl transition-colors">
              Falar com a gente
            </Link>
            <Link href="/ministerios" className="px-8 py-3.5 border border-[#adebe2] hover:border-[#32cdb6] text-[#0a2924] font-body font-medium rounded-xl transition-colors">
              Ver ministérios
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
