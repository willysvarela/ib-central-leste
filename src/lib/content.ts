/**
 * Content Layer — CMS-Ready
 *
 * All content is defined here as static data.
 * To connect a headless CMS (Sanity, Contentful, Payload, etc.),
 * replace the return values of each function with API calls.
 * The TypeScript interfaces remain unchanged — just swap the data source.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "youtube" | "spotify";
  href: string;
}

export interface ServiceTime {
  day: string;
  times: string[];
}

export interface ChurchInfo {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  city: string;
  cep: string;
  phone: string;
  email: string;
  mapsUrl: string;
  services: ServiceTime[];
  socials: SocialLink[];
  foundedYear: number;
}

export interface HeroSlide {
  headline: string;
  subheadline: string;
  cta: { label: string; href: string };
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
}

export interface SermonItem {
  id: string;
  title: string;
  speaker: string;
  series: string;
  date: string;
  duration: string;
  thumbnail: string;
  youtubeUrl: string;
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  leader: string;
  meetingInfo: string;
  image: string;
  color: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  leader: string;
  email: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// ─── Church Info ──────────────────────────────────────────────────────────────

export async function getChurchInfo(): Promise<ChurchInfo> {
  return {
    name: "Igreja Batista Central Leste",
    shortName: "IBCL",
    tagline: "Fé, Palavra de Deus e Amizade",
    address: "Av. Cosme Ferreira, 2690 - Aleixo",
    city: "Manaus - AM",
    cep: "CEP 69.085-000",
    phone: "(92) 99999-0000",
    email: "contato@ibcentralleste.com.br",
    mapsUrl:
      "https://maps.google.com/?q=Igreja+Batista+Central+Leste+Manaus+Av+Cosme+Ferreira+2690",
    services: [
      {
        day: "Domingo",
        times: ["08h00", "19h00"],
      },
      {
        day: "Quarta-feira",
        times: ["19h30"],
      },
      {
        day: "Sábado",
        times: ["19h30"],
      },
    ],
    socials: [
      { platform: "instagram", href: "https://instagram.com/ibcentralleste" },
      { platform: "facebook", href: "https://facebook.com/ibcentralleste" },
      { platform: "youtube", href: "https://youtube.com/@ibcentralleste" },
    ],
    foundedYear: 2004,
  };
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export async function getHeroSlides(): Promise<HeroSlide[]> {
  return [
    {
      headline: "Uma família unida pela fé",
      subheadline:
        "Venha nos conhecer. Somos uma comunidade que vive a Palavra de Deus com alegria e propósito.",
      cta: { label: "Planeje sua visita", href: "/visitante" },
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80",
    },
    {
      headline: "Crescendo juntos em Cristo",
      subheadline:
        "Ministérios para todas as idades. Encontre seu lugar na nossa comunidade.",
      cta: { label: "Ver ministérios", href: "/ministerios" },
      image:
        "https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=1920&q=80",
    },
    {
      headline: "Servindo Manaus desde 2004",
      subheadline:
        "Mais de 20 anos transformando vidas na Zona Leste de Manaus.",
      cta: { label: "Nossa história", href: "/visitante#historia" },
      image:
        "https://images.unsplash.com/photo-1477420040000-5f0eb7b17b87?auto=format&fit=crop&w=1920&q=80",
    },
  ];
}

export async function getUpcomingEvents(): Promise<EventItem[]> {
  return [
    {
      id: "1",
      title: "Culto de Domingo",
      date: "Todo domingo",
      time: "08h e 19h",
      location: "Templo principal",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      category: "Culto",
    },
    {
      id: "2",
      title: "Semana Santa 2025",
      date: "14 a 20 de Abril",
      time: "19h30",
      location: "Templo principal",
      image:
        "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80",
      category: "Evento especial",
    },
    {
      id: "3",
      title: "Retiro de Jovens",
      date: "28 a 30 de Março",
      time: "A partir das 18h",
      location: "Sítio da Igreja",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      category: "Jovens",
    },
    {
      id: "4",
      title: "Culto da Família",
      date: "Toda quarta-feira",
      time: "19h30",
      location: "Templo principal",
      image:
        "https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=800&q=80",
      category: "Culto",
    },
  ];
}

export async function getFeaturedSermons(): Promise<SermonItem[]> {
  return [
    {
      id: "1",
      title: "O Propósito da Fé",
      speaker: "Pr. Daniel Costa",
      series: "Fundamentos da Fé",
      date: "2 Mar 2025",
      duration: "45 min",
      thumbnail:
        "https://images.unsplash.com/photo-1524508762098-d40de8a22fa0?auto=format&fit=crop&w=800&q=80",
      youtubeUrl: "https://youtube.com/@ibcentralleste",
    },
    {
      id: "2",
      title: "Comunhão que Transforma",
      speaker: "Pr. Daniel Costa",
      series: "Fundamentos da Fé",
      date: "23 Fev 2025",
      duration: "42 min",
      thumbnail:
        "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=800&q=80",
      youtubeUrl: "https://youtube.com/@ibcentralleste",
    },
    {
      id: "3",
      title: "A Graça que Sustenta",
      speaker: "Ev. Marcos Lima",
      series: "Série Especial",
      date: "16 Fev 2025",
      duration: "38 min",
      thumbnail:
        "https://images.unsplash.com/photo-1507692049790-de58290a4759?auto=format&fit=crop&w=800&q=80",
      youtubeUrl: "https://youtube.com/@ibcentralleste",
    },
  ];
}

// ─── Visitor Page ─────────────────────────────────────────────────────────────

export async function getVisitorFaqs(): Promise<FaqItem[]> {
  return [
    {
      question: "Como é o culto da IBCL?",
      answer:
        "Nossos cultos são momentos de louvor, oração e pregação da Palavra de Deus. O ambiente é acolhedor e descontraído. Você pode vir como é — não há código de vestimenta.",
    },
    {
      question: "Tenho filhos. Há programação para crianças?",
      answer:
        "Sim! O ministério infantil funciona durante os cultos de domingo com atividades específicas para cada faixa etária, em um ambiente seguro e divertido.",
    },
    {
      question: "Preciso ser batizado para participar?",
      answer:
        "Não. Todos são bem-vindos independentemente de background religioso. Venha nos conhecer primeiro, e se quiser saber mais sobre batismo e membros, temos aulas especiais para isso.",
    },
    {
      question: "Como chego até a igreja?",
      answer:
        "Estamos na Av. Cosme Ferreira, 2690 - Aleixo, Manaus/AM. Há estacionamento disponível. Aceitamos ônibus das linhas 343, 650 e 010 (parada em frente à igreja).",
    },
    {
      question: "Há grupos pequenos ou células?",
      answer:
        "Sim! Temos células em vários bairros de Manaus. Entre em contato para encontrar o grupo mais próximo de você.",
    },
    {
      question: "Posso assistir online?",
      answer:
        "Sim. Transmitimos os cultos ao vivo pelo YouTube (@ibcentralleste) e no Facebook. Os cultos também ficam disponíveis para assistir depois.",
    },
  ];
}

// ─── Ministries ───────────────────────────────────────────────────────────────

export async function getMinistries(): Promise<Ministry[]> {
  return [
    {
      id: "adoracao",
      name: "Ministério de Adoração",
      description:
        "Lideramos a congregação na adoração a Deus através da música e das artes. Nossa equipe é composta por músicos, cantores e técnicos de som dedicados a criar uma atmosfera genuína de encontro com Deus.",
      leader: "Anderson Melo",
      meetingInfo: "Ensaios: Sábados às 17h",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      color: "#C8A84B",
    },
    {
      id: "jovens",
      name: "Juventude IBCL",
      description:
        "Um espaço para jovens entre 15 e 30 anos crescerem em fé, construírem amizades reais e descobrirem o propósito de Deus para suas vidas. Cultos, retiros, missões e muito mais.",
      leader: "Thiago Nascimento",
      meetingInfo: "Sábados às 19h30",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      color: "#2D6A4F",
    },
    {
      id: "infantil",
      name: "Ministério Infantil",
      description:
        "Plantamos a semente da fé nas crianças de 0 a 12 anos. Com atividades lúdicas, histórias bíblicas e adoração infantil, cada criança aprende sobre o amor de Deus de forma divertida e segura.",
      leader: "Juliana Ferreira",
      meetingInfo: "Domingos (durante os cultos)",
      image:
        "https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=800&q=80",
      color: "#E07B39",
    },
    {
      id: "mulheres",
      name: "Ministério de Mulheres",
      description:
        "Um ministério que fortalece mulheres por meio da Palavra, comunhão e serviço. Realizamos encontros, estudos bíblicos, retiros e ações sociais que impactam a vida das mulheres e de suas famílias.",
      leader: "Pastora Graça Costa",
      meetingInfo: "Quinzenais — Sábados às 15h",
      image:
        "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=800&q=80",
      color: "#7B4F9E",
    },
    {
      id: "homens",
      name: "Ministério de Homens",
      description:
        "Um chamado para homens que querem crescer como líderes em casa, na igreja e na sociedade. Encontros de oração, estudo bíblico e projetos de impacto comunitário.",
      leader: "Carlos Souza",
      meetingInfo: "Sábados às 7h (café da manhã)",
      image:
        "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80",
      color: "#1A3A5C",
    },
    {
      id: "missoes",
      name: "Missões",
      description:
        "Compartilhamos o Evangelho além de nossas paredes — no bairro, na cidade, no estado e além. Apoiamos missionários, realizamos ações evangelísticas e somos parceiros de missão no Amazonas.",
      leader: "Pr. Renato Alves",
      meetingInfo: "Reuniões mensais — primeira quarta",
      image:
        "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
      color: "#8B1A1A",
    },
  ];
}

// ─── Departments ──────────────────────────────────────────────────────────────

export async function getDepartments(): Promise<Department[]> {
  return [
    {
      id: "comunicacao",
      name: "Comunicação",
      description:
        "Responsável pela identidade visual, redes sociais, transmissões ao vivo, fotografia e comunicação oficial da igreja. Garantimos que a mensagem da IBCL alcance mais pessoas.",
      leader: "Rafael Monteiro",
      email: "comunicacao@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "ebd",
      name: "Escola Bíblica Dominical",
      description:
        "O ensino sistemático da Bíblia para todas as idades, toda semana. Nossa EBD forma discípulos sólidos com fundamento na Palavra de Deus.",
      leader: "Professora Sandra Lima",
      email: "ebd@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "social",
      name: "Ação Social",
      description:
        "Expressamos o amor de Deus de forma prática. Distribuição de alimentos, apoio a famílias em vulnerabilidade e projetos de impacto na Zona Leste de Manaus.",
      leader: "Deaconess Maria Santos",
      email: "social@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "financas",
      name: "Finanças e Mordomia",
      description:
        "Gestão transparente e responsável dos recursos da igreja, garantindo que os dízimos e ofertas sejam usados com integridade para a obra de Deus.",
      leader: "Diácono Paulo Ramos",
      email: "financas@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "celulas",
      name: "Grupos e Células",
      description:
        "Pequenos grupos que se reúnem em casas e bairros de Manaus para comunhão, oração e estudo bíblico. A igreja que se multiplica fora das quatro paredes.",
      leader: "Pr. Daniel Costa",
      email: "celulas@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "eventos",
      name: "Eventos e Recepção",
      description:
        "Organização dos eventos, festas comemorativas, recepção de visitantes e hospitalidade. Cuidamos para que cada pessoa se sinta em casa na IBCL.",
      leader: "Lúcia Teixeira",
      email: "eventos@ibcentralleste.com.br",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    },
  ];
}
