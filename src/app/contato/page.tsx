import type { Metadata } from "next";
import Image from "next/image";
import { getChurchInfo } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Igreja Batista Central Leste. Endereço, telefone, e-mail e formulário de contato.",
};

export default async function ContatoPage() {
  const church = await getChurchInfo();

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[50vh] min-h-[360px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80"
            alt="Contato IBCL"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2924] via-black/50 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Fale conosco
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Contato
          </h1>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Informações
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-8">
              Como nos encontrar
            </h2>

            <div className="space-y-6 mb-10">
              {[
                {
                  label: "Endereço",
                  value: `${church.address}, ${church.city} · ${church.cep}`,
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  ),
                  href: church.mapsUrl,
                },
                {
                  label: "Telefone",
                  value: church.phone,
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  ),
                  href: `tel:${church.phone.replace(/\D/g, "")}`,
                },
                {
                  label: "E-mail",
                  value: church.email,
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  ),
                  href: `mailto:${church.email}`,
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#32cdb6]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-5 h-5 text-[#32cdb6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#2d7a6d] font-body font-semibold uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.label === "Endereço" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-[#0a2924] font-body hover:text-[#32cdb6] transition-colors"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Redes sociais */}
            <div>
              <p className="text-xs text-[#2d7a6d] font-body font-semibold uppercase tracking-wider mb-4">
                Redes sociais
              </p>
              <div className="flex gap-3">
                {church.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#eafaf8] hover:bg-[#32cdb6] rounded-lg text-sm font-body font-medium text-[#0a2924] capitalize transition-colors"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            </div>

            {/* Horários */}
            <div className="mt-10 p-6 bg-[#eafaf8] rounded-2xl">
              <p className="text-xs text-[#2d7a6d] font-body font-semibold uppercase tracking-wider mb-4">
                Horários de culto
              </p>
              <div className="space-y-3">
                {church.services.map((s) => (
                  <div key={s.day} className="flex justify-between items-center font-body text-sm">
                    <span className="font-semibold text-[#0a2924]">{s.day}</span>
                    <span className="text-[#32cdb6] font-medium">
                      {s.times.join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <p className="text-[#32cdb6] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-4">
              Formulário
            </p>
            <h2 className="font-display text-4xl font-bold text-[#0a2924] mb-8">
              Envie uma mensagem
            </h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 bg-white border border-[#adebe2] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#b8b4ae] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 bg-white border border-[#adebe2] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#b8b4ae] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/20 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="(92) 9 9999-9999"
                  className="w-full px-4 py-3 bg-white border border-[#adebe2] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#b8b4ae] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">
                  Assunto *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 bg-white border border-[#adebe2] rounded-xl text-sm font-body text-[#0a2924] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/20 transition-all appearance-none"
                >
                  <option value="">Selecione um assunto</option>
                  <option value="visita">Quero visitar a igreja</option>
                  <option value="ministerio">Participar de um ministério</option>
                  <option value="batismo">Informações sobre batismo</option>
                  <option value="celula">Encontrar uma célula perto de mim</option>
                  <option value="casamento">Casamento na igreja</option>
                  <option value="pastoral">Atendimento pastoral</option>
                  <option value="outro">Outro assunto</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-body font-semibold text-[#0a2924] mb-2">
                  Mensagem *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Escreva sua mensagem..."
                  className="w-full px-4 py-3 bg-white border border-[#adebe2] rounded-xl text-sm font-body text-[#0a2924] placeholder-[#b8b4ae] focus:outline-none focus:border-[#32cdb6] focus:ring-2 focus:ring-[#32cdb6]/20 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#32cdb6] hover:bg-[#5bd7c5] text-[#0a2924] font-body font-semibold rounded-xl transition-colors text-base"
              >
                Enviar mensagem
              </button>
              <p className="text-xs text-[#b8b4ae] font-body text-center">
                Responderemos em até 2 dias úteis.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="h-80 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.1!2d-59.99!3d-3.09!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sIgreja+Batista+Central+Leste!5e0!3m2!1spt-BR!2sbr!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização da Igreja Batista Central Leste"
          className="grayscale contrast-110"
        />
      </section>
    </>
  );
}
