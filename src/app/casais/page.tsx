import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "IBCL Casais — Grupos de Oração",
  description:
    "Grupos de casais que se reúnem semanalmente em casas por toda Manaus. Cadastre-se e encontre o grupo mais próximo de você.",
};

const BAIRROS_MANAUS = [
  "Aleixo",
  "Alvorada",
  "Cidade Nova",
  "Coroado",
  "Da Paz",
  "Dom Pedro",
  "Flores",
  "Japiim",
  "Jorge Teixeira",
  "Lago Azul",
  "Novo Aleixo",
  "Novo Israel",
  "Petrópolis",
  "Planalto",
  "São José Operário",
  "Tancredo Neves",
  "Tarumã",
  "Outro",
];

export default function CasaisPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=1920&q=80"
            alt="IBCL Casais"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1918] via-black/60 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <Link
            href="/departamentos"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-body mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Departamentos
          </Link>
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            IBCL Casais
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white max-w-2xl leading-tight">
            A igreja que acontece nas casas
          </h1>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-[#1a1918]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
            Casamentos fortes constroem famílias fortes
          </h2>
          <p className="text-white/70 font-body text-lg leading-relaxed">
            O IBCL Casais acredita que o casamento é uma aliança sagrada que merece
            ser cuidada e cultivada. Por isso, promovemos encontros, eventos
            especiais e — o coração do nosso departamento — os{" "}
            <span className="text-[#c8a84b] font-semibold">
              Grupos de Oração (GOs)
            </span>
            : comunidades de casais que se reúnem semanalmente em casas por toda
            a cidade de Manaus.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
              Como funciona
            </p>
            <h2 className="font-display text-4xl font-bold text-[#1a1918]">
              Os Grupos de Oração
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1477420040000-5f0eb7b17b87?auto=format&fit=crop&w=800&q=80"
                alt="Grupo de casais reunidos"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-[#7a7570] font-body leading-relaxed mb-5 text-lg">
                Os GOs são grupos pequenos — geralmente de 4 a 8 casais — que se
                encontram <strong className="text-[#1a1918]">semanalmente</strong> na
                casa de um dos participantes, em diferentes bairros de Manaus.
              </p>
              <p className="text-[#7a7570] font-body leading-relaxed mb-5">
                Cada encontro tem um tempo de louvor, estudo bíblico voltado para
                o relacionamento conjugal e familiar, oração e, claro, muita
                comunhão. É um espaço onde os casais se conhecem de verdade,
                partilham experiências e crescem juntos na fé.
              </p>
              <p className="text-[#7a7570] font-body leading-relaxed">
                Os grupos são liderados por casais treinados e acompanhados pelos
                líderes do departamento, Drielle e Gabriel.
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                ),
                title: "Nas casas",
                description: "Ambiente íntimo e acolhedor, sem formalidades.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                ),
                title: "Toda semana",
                description: "Encontros regulares para construir amizades de verdade.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                ),
                title: "Por toda Manaus",
                description: "Grupos em vários bairros — sempre um perto de você.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                ),
                title: "Casais que crescem",
                description: "Fé, Palavra e amizade — juntos como casal.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-[#f0ede6] rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-[#c8a84b]/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-[#c8a84b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="font-display text-base font-bold text-[#1a1918] mb-2">
                  {item.title}
                </h3>
                <p className="text-[#7a7570] font-body text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CADASTRO FORM ── */}
      <section className="py-24 bg-[#111110]">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
              Participe
            </p>
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Encontre um grupo perto de você
            </h2>
            <p className="text-white/60 font-body leading-relaxed">
              Preencha o formulário abaixo e entraremos em contato para te conectar
              ao Grupo de Oração mais próximo do seu bairro.
            </p>
          </div>

          <form className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5">
            {/* Casal */}
            <div>
              <label className="block text-sm font-body font-semibold text-white mb-2">
                Nome do casal *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: João e Maria Silva"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-[#c8a84b] focus:ring-2 focus:ring-[#c8a84b]/20 transition-all"
              />
            </div>

            {/* Telefone */}
            <div>
              <label className="block text-sm font-body font-semibold text-white mb-2">
                Telefone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="(92) 9 9999-9999"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-[#c8a84b] focus:ring-2 focus:ring-[#c8a84b]/20 transition-all"
              />
            </div>

            {/* Bairro */}
            <div>
              <label className="block text-sm font-body font-semibold text-white mb-2">
                Bairro onde moram *
              </label>
              <select
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white focus:outline-none focus:border-[#c8a84b] focus:ring-2 focus:ring-[#c8a84b]/20 transition-all appearance-none"
              >
                <option value="" className="text-[#1a1918]">
                  Selecione o bairro
                </option>
                {BAIRROS_MANAUS.map((b) => (
                  <option key={b} value={b} className="text-[#1a1918]">
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Há quanto tempo casados */}
            <div>
              <label className="block text-sm font-body font-semibold text-white mb-2">
                Há quanto tempo são casados?
              </label>
              <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white focus:outline-none focus:border-[#c8a84b] focus:ring-2 focus:ring-[#c8a84b]/20 transition-all appearance-none">
                <option value="" className="text-[#1a1918]">
                  Opcional
                </option>
                <option value="0-1" className="text-[#1a1918]">Menos de 1 ano (noivos inclusos)</option>
                <option value="1-5" className="text-[#1a1918]">1 a 5 anos</option>
                <option value="5-10" className="text-[#1a1918]">5 a 10 anos</option>
                <option value="10-20" className="text-[#1a1918]">10 a 20 anos</option>
                <option value="20+" className="text-[#1a1918]">Mais de 20 anos</option>
              </select>
            </div>

            {/* Mensagem */}
            <div>
              <label className="block text-sm font-body font-semibold text-white mb-2">
                Alguma observação?
              </label>
              <textarea
                rows={3}
                placeholder="Horários preferenciais, dúvidas, etc."
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-body text-white placeholder-white/30 focus:outline-none focus:border-[#c8a84b] focus:ring-2 focus:ring-[#c8a84b]/20 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#c8a84b] hover:bg-[#e2c97e] text-[#1a1918] font-body font-semibold rounded-xl transition-colors text-base"
            >
              Quero participar de um grupo!
            </button>

            <p className="text-xs text-white/40 font-body text-center">
              Entraremos em contato pelo WhatsApp em até 3 dias úteis para te
              conectar ao grupo mais próximo de você. 🏠
            </p>
          </form>
        </div>
      </section>

      {/* ── LEADERS ── */}
      <section className="py-20 bg-[#f0ede6]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#c8a84b] text-sm uppercase tracking-[0.2em] font-body font-semibold mb-3">
            Liderança
          </p>
          <h2 className="font-display text-3xl font-bold text-[#1a1918] mb-4">
            Coordenado por Drielle e Gabriel
          </h2>
          <p className="text-[#7a7570] font-body leading-relaxed mb-8 max-w-2xl mx-auto">
            O IBCL Casais é coordenado por Drielle e Gabriel, um casal comprometido
            com o fortalecimento dos casamentos na IBCL. Eles acompanham de perto
            os grupos e estão disponíveis para conversar com qualquer casal que
            queira fazer parte.
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a1918] hover:bg-[#2d2b29] text-white font-body font-semibold rounded-md transition-colors"
          >
            Falar com a liderança
          </Link>
        </div>
      </section>
    </>
  );
}
