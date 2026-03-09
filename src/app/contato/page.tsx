import type { Metadata } from "next";
import Link from "next/link";
import { getChurchInfo, CHURCH_WHATSAPP } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Igreja Batista Central Leste — Av. Cosme Ferreira, 2690, Aleixo, Manaus/AM. Telefone, e-mail e formulário de contato.",
};

export default async function ContatoPage() {
  const church = await getChurchInfo();
  const waUrl = `https://wa.me/${CHURCH_WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre a Igreja Batista Central Leste.")}`;

  return (
    <>
      {/* ── HEADER ── */}
      <section className="pt-32 pb-16 border-b border-[#d6f5f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#2d7a6d] font-body mb-6">
            <Link href="/" className="hover:text-[#0a2924] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[#0a2924]">Contato</span>
          </nav>
          <div className="max-w-2xl">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Fale conosco
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#0a2924] mb-5">
              Como podemos<br />te ajudar?
            </h1>
            <p className="text-lg text-[#2d7a6d] font-body">
              Tem dúvidas, quer saber mais sobre um ministério, ou só quer
              dizer olá — estamos aqui.
            </p>
          </div>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-5 gap-16">
          {/* Info — 2 cols */}
          <div className="lg:col-span-2 space-y-8">
            {/* WhatsApp highlight */}
            <div className="bg-[#eafaf8] border border-[#d6f5f0] rounded-2xl p-7">
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
                Resposta rápida
              </p>
              <p className="text-[#0a2924] font-body font-semibold mb-4">
                Prefere falar pelo WhatsApp? A gente responde rápido.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-body font-semibold rounded-xl transition-colors text-sm w-full justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Falar pelo WhatsApp
              </a>
            </div>

            {/* Info */}
            <div className="space-y-5">
              {[
                {
                  label: "Endereço",
                  content: `${church.address}, ${church.city} · ${church.cep}`,
                  href: church.mapsUrl,
                  linkLabel: "Ver no mapa →",
                },
                {
                  label: "E-mail",
                  content: church.email,
                  href: `mailto:${church.email}`,
                  linkLabel: null,
                },
                {
                  label: "Telefone",
                  content: church.phone,
                  href: `tel:${church.phone.replace(/\D/g, "")}`,
                  linkLabel: null,
                },
              ].map((item) => (
                <div key={item.label} className="pb-5 border-b border-[#eafaf8] last:border-0">
                  <p className="text-xs text-[#32cdb6] font-body font-bold uppercase tracking-widest mb-1">{item.label}</p>
                  <a href={item.href} target={item.label === "Endereço" ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-[#0a2924] font-body hover:text-[#32cdb6] transition-colors">
                    {item.content}
                  </a>
                  {item.linkLabel && (
                    <div><a href={item.href} target="_blank" rel="noopener noreferrer" className="text-xs text-[#32cdb6] font-body font-medium hover:text-[#28a492] transition-colors">{item.linkLabel}</a></div>
                  )}
                </div>
              ))}
            </div>

            {/* Horários */}
            <div className="bg-[#0a2924] rounded-2xl p-6">
              <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
                Horários dos cultos
              </p>
              {church.services.map((s) => (
                <div key={s.day} className="flex justify-between items-center py-2.5 border-b border-white/10 last:border-0">
                  <span className="text-sm text-white font-body font-semibold">{s.day}</span>
                  <span className="text-sm text-[#32cdb6] font-body">{s.times.join(" · ")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            <p className="text-[#32cdb6] text-xs uppercase tracking-widest font-body font-bold mb-4">
              Formulário
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0a2924] mb-8">
              Envie uma mensagem
            </h2>

            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">Nome *</label>
                  <input type="text" required placeholder="Seu nome completo"
                    className="w-full px-4 py-3 bg-white border border-[#d6f5f0] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#84e1d3] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/15 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">E-mail *</label>
                  <input type="email" required placeholder="seu@email.com"
                    className="w-full px-4 py-3 bg-white border border-[#d6f5f0] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#84e1d3] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/15 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">Telefone / WhatsApp</label>
                <input type="tel" placeholder="(92) 9 9999-9999"
                  className="w-full px-4 py-3 bg-white border border-[#d6f5f0] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#84e1d3] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/15 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">Assunto *</label>
                <select required className="w-full px-4 py-3 bg-white border border-[#d6f5f0] rounded-xl text-sm font-body text-[#0a2924] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/15 transition-all appearance-none">
                  <option value="">Selecione um assunto</option>
                  <option value="visita">Quero visitar a igreja</option>
                  <option value="ministerio">Participar de um ministério</option>
                  <option value="batismo">Informações sobre batismo</option>
                  <option value="celula">Encontrar um grupo de oração</option>
                  <option value="casamento">Casamento na igreja</option>
                  <option value="pastoral">Atendimento pastoral</option>
                  <option value="outro">Outro assunto</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">Mensagem *</label>
                <textarea required rows={5} placeholder="Escreva sua mensagem..."
                  className="w-full px-4 py-3 bg-white border border-[#d6f5f0] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#84e1d3] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/15 transition-all resize-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-[#32cdb6] hover:bg-[#28a492] text-white font-body font-semibold rounded-xl transition-colors text-base">
                Enviar mensagem
              </button>
              <p className="text-xs text-[#84e1d3] font-body text-center">
                Responderemos em até 2 dias úteis.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="h-72 border-t border-[#d6f5f0]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.1!2d-59.99!3d-3.09!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sIgreja+Batista+Central+Leste!5e0!3m2!1spt-BR!2sbr!4v1"
          width="100%" height="100%"
          style={{ border: 0 }}
          allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização da Igreja Batista Central Leste — Manaus, AM"
        />
      </section>
    </>
  );
}
