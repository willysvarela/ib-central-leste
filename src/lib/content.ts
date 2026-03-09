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

export interface DepartmentFeature {
  title: string;
  description: string;
  icon: "book" | "heart" | "users" | "shield" | "star" | "pray" | "music" | "home" | "seedling" | "crown";
}

export interface Department {
  id: string;
  name: string;
  ageRange?: string;
  tagline: string;
  description: string;
  overview: string;
  leaders: string;
  meetingInfo: string;
  image: string;
  heroImage: string;
  secondImage: string;
  features: DepartmentFeature[];
  color: string;
  whatsappMessage: string;
}

// Church WhatsApp number — update to real number before launch
export const CHURCH_WHATSAPP = "5592999990000";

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
        times: ["18h00"],
      },
    ],
    socials: [
      { platform: "instagram", href: "https://instagram.com/ibcentralleste" },
      { platform: "facebook", href: "https://facebook.com/ibcentralleste" },
      { platform: "youtube", href: "https://www.youtube.com/@videosibcl" },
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
        "Mais de 20 anos transformando vidas na Manaus.",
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
      time: "18h",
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

const YT_CHANNEL_ID = "UCXRSHyqUNm3jJVwGfpOn2HA";
const YT_FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;

function parseDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" });
}

function extractParts(rawTitle: string): { title: string; speaker: string; series: string } {
  // Format from channel: "Culto familiar IBCL - [Title] | [Speaker]"
  const [seriesAndTitle, speaker] = rawTitle.split(" | ");
  const dashIdx = seriesAndTitle.indexOf(" - ");
  const series = dashIdx >= 0 ? seriesAndTitle.slice(0, dashIdx).trim() : "Culto IBCL";
  const title = dashIdx >= 0 ? seriesAndTitle.slice(dashIdx + 3).trim() : rawTitle;
  return { title, speaker: speaker?.trim() ?? "IBCL", series };
}

export async function getFeaturedSermons(): Promise<SermonItem[]> {
  try {
    const res = await fetch(YT_FEED, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("feed unavailable");
    const xml = await res.text();

    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 3);

    return entries.map((m) => {
      const entry = m[1];
      const videoId = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? "";
      const rawTitle = entry.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
      const published = entry.match(/<published>(.*?)<\/published>/)?.[1] ?? "";
      const thumbnail =
        entry.match(/media:thumbnail url="(.*?)"/)?.[1] ??
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

      const { title, speaker, series } = extractParts(rawTitle);

      return {
        id: videoId,
        title,
        speaker,
        series,
        date: parseDate(published),
        duration: "",
        thumbnail,
        youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
      };
    });
  } catch {
    // Fallback — replace with real IDs as needed
    return [
      {
        id: "kFNuDhSH7Bg",
        title: "A mulher sensata",
        speaker: "Pr. Leandro Rodrigues",
        series: "Culto familiar IBCL",
        date: "8 de mar. de 2026",
        duration: "",
        thumbnail: "https://i.ytimg.com/vi/kFNuDhSH7Bg/hqdefault.jpg",
        youtubeUrl: "https://www.youtube.com/watch?v=kFNuDhSH7Bg",
      },
      {
        id: "9iND0eIpiMk",
        title: "Conhecendo o Senhor, Parte 2",
        speaker: "Pr. Leandro Rodrigues",
        series: "Culto familiar IBCL",
        date: "2 de mar. de 2026",
        duration: "",
        thumbnail: "https://i.ytimg.com/vi/9iND0eIpiMk/hqdefault.jpg",
        youtubeUrl: "https://www.youtube.com/watch?v=9iND0eIpiMk",
      },
      {
        id: "8iADKIczY8Q",
        title: "Conhecendo o Senhor",
        speaker: "Pr. Leandro Rodrigues",
        series: "Culto familiar IBCL",
        date: "23 de fev. de 2026",
        duration: "",
        thumbnail: "https://i.ytimg.com/vi/8iADKIczY8Q/hqdefault.jpg",
        youtubeUrl: "https://www.youtube.com/watch?v=8iADKIczY8Q",
      },
    ];
  }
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
      leader: "Coordenação de Adoração",
      meetingInfo: "Ensaios: Sábados às 17h",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      color: "#32CDB6",
    },
    {
      id: "mulheres",
      name: "Ministério de Mulheres",
      description:
        "Um ministério que fortalece mulheres por meio da Palavra, comunhão e serviço. Realizamos encontros, estudos bíblicos, retiros e ações sociais que impactam a vida das mulheres e de suas famílias.",
      leader: "Coordenação de Mulheres",
      meetingInfo: "Quinzenais — Sábados às 15h",
      image:
        "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=800&q=80",
      color: "#32cdb6",
    },
    {
      id: "homens",
      name: "Ministério de Homens",
      description:
        "Um chamado para homens que querem crescer como líderes em casa, na igreja e na sociedade. Encontros de oração, estudo bíblico e projetos de impacto comunitário.",
      leader: "Coordenação de Homens",
      meetingInfo: "Sábados às 7h (café da manhã)",
      image:
        "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80",
      color: "#3363ff",
    },
    {
      id: "missoes",
      name: "Missões",
      description:
        "Compartilhamos o Evangelho além de nossas paredes — no bairro, na cidade, no estado e além. Apoiamos missionários, realizamos ações evangelísticas e somos parceiros de missão no Amazonas.",
      leader: "Coordenação de Missões",
      meetingInfo: "Reuniões mensais — primeira quarta",
      image:
        "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
      color: "#c0b10c",
    },
  ];
}

// ─── Departments ──────────────────────────────────────────────────────────────

const DEPARTMENTS_DATA: Department[] = [
  {
    id: "kids",
    name: "IBCL Kids",
    ageRange: "3 a 11 anos",
    tagline: "Plantando a fé desde a infância",
    description: "Um espaço seguro, colorido e cheio de vida para crianças entre 3 e 11 anos encontrarem Deus de forma lúdica e transformadora.",
    overview: "O IBCL Kids existe para que cada criança conheça Jesus de um jeito real. Acreditamos que a fé deve ser plantada cedo — por isso criamos um ambiente seguro, divertido e biblicamente rico para crianças de 3 a 11 anos. Funcionamos aos domingos durante os cultos, em paralelo à programação dos adultos, para que toda a família possa crescer ao mesmo tempo.",
    leaders: "Rickson e Dayane",
    meetingInfo: "Domingo, durante os cultos (18h)",
    color: "#e81725",
    image: "https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Tenho interesse em saber mais sobre o IBCL Kids para meu filho(a).",
    features: [
      { title: "Ambiente 100% seguro", description: "Equipe treinada, credenciamento dos responsáveis, espaço monitorado. A segurança da sua criança é a nossa prioridade número um.", icon: "shield" },
      { title: "Ensino bíblico por faixa etária", description: "Cada faixa — Pré (3-5), Primários (6-8) e Juniores (9-11) — tem programação específica adaptada ao desenvolvimento da criança.", icon: "book" },
      { title: "Adoração infantil", description: "Momentos de louvor pensados para crianças: músicas, dinâmicas e atividades que ensinam o significado de adorar a Deus com alegria.", icon: "music" },
      { title: "Parceria com os pais", description: "Enviamos conteúdo semanal para os pais continuarem a conversa em casa. Acreditamos que os pais são os principais discipuladores dos filhos.", icon: "heart" },
    ],
  },
  {
    id: "teens",
    name: "IBCL Teens",
    ageRange: "12 a 14 anos",
    tagline: "Construindo identidade em Cristo",
    description: "Espaço de fé, amizade e descoberta para adolescentes de 12 a 14 anos que buscam propósito na fase mais transformadora da vida.",
    overview: "Os anos da adolescência moldam quem somos para sempre. O IBCL Teens é um lugar onde jovens de 12 a 14 anos podem ser honestos, fazer perguntas difíceis e construir uma fé que seja genuinamente deles — em um ambiente de amizade, cuidado e verdade. Nos reunimos todo sábado às 16h.",
    leaders: "Willys e Maisa",
    meetingInfo: "Todo sábado, às 16h",
    color: "#a320df",
    image: "https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1529156069-d6a44e580cb6?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Quero saber mais sobre o IBCL Teens para o(a) meu/minha adolescente.",
    features: [
      { title: "Amizades que edificam", description: "Conexões reais com outros adolescentes cristãos. Um círculo de amizade que aponta para Cristo e incentiva o crescimento.", icon: "users" },
      { title: "Estudo bíblico relevante", description: "Conversas sobre identidade, pressão social e fé — com fundamento na Palavra de Deus. Sem rodeios, com profundidade.", icon: "book" },
      { title: "Mentoria e cuidado", description: "Líderes que caminham ao lado dos jovens, ouvem suas histórias e investem no seu desenvolvimento pessoal e espiritual.", icon: "heart" },
      { title: "Experiências de impacto", description: "Retiros, missões e eventos que tiram os jovens da zona de conforto e mostram na prática o que significa seguir a Jesus.", icon: "star" },
    ],
  },
  {
    id: "jovem",
    name: "IBCL Jovem",
    ageRange: "+15 anos (não casados)",
    tagline: "Fé que move, propósito que transforma",
    description: "Juventude vibrante para maiores de 15 anos. Louvor, Palavra, comunhão e missão todo sábado às 19h.",
    overview: "O IBCL Jovem é um movimento de jovens acima de 15 anos comprometidos com a Palavra de Deus e com a missão de transformar Manaus. Nossos encontros são aos sábados às 19h — cheios de adoração autêntica, pregação bíblica e comunhão real. Aqui você encontra um lugar para crescer, servir e descobrir o propósito de Deus para a sua vida.",
    leaders: "Joanison e Jucielly",
    meetingInfo: "Todo sábado, às 19h",
    color: "#3363ff",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Tenho interesse em participar do IBCL Jovem.",
    features: [
      { title: "Adoração autêntica", description: "Momentos de louvor que vão além da música — uma experiência genuína de encontro com Deus em comunidade.", icon: "music" },
      { title: "Palavra com profundidade", description: "Pregações bíblicas que falam da vida real, desafiam o crescimento e dão base sólida para as decisões da juventude.", icon: "book" },
      { title: "Comunidade que acolhe", description: "Seja novo ou já parte da família — aqui você é recebido, tem espaço para crescer e nunca caminha sozinho.", icon: "users" },
      { title: "Missão e serviço", description: "A juventude IBCL não fica só nos cultos. Servimos Manaus, alcançamos pessoas e levamos o Evangelho além das quatro paredes.", icon: "star" },
    ],
  },
  {
    id: "casais",
    name: "IBCL Casais",
    tagline: "Juntos em fé, amor e propósito",
    description: "Ministério de casais com grupos de oração semanais em casas por toda Manaus, além de eventos especiais ao longo do ano.",
    overview: "O IBCL Casais acredita que um casamento saudável começa em Deus. Por isso reunimos casais em dois formatos: os Grupos de Oração (GOs) — encontros semanais em casas por toda a cidade — e eventos especiais que aprofundam o relacionamento entre os casais e com Deus. Seja você um casal com anos de história ou recém-casados, há um grupo perto de você.",
    leaders: "Drielle e Gabriel",
    meetingInfo: "GOs semanais + Eventos especiais",
    color: "#32cdb6",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1529070538774-1843cb3265bb?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Somos um casal e queremos saber mais sobre o IBCL Casais e os grupos de oração.",
    features: [
      { title: "Grupos de Oração (GOs)", description: "Encontros semanais em casas por vários bairros de Manaus. Um espaço íntimo para orar, estudar a Bíblia e crescer com outros casais.", icon: "home" },
      { title: "Eventos especiais", description: "Jantares, retiros e encontros temáticos ao longo do ano para aprofundar a conexão entre os casais e renovar o compromisso conjugal.", icon: "star" },
      { title: "Comunhão real", description: "Amizades que vão além dos cultos — casais que se apoiam, oram uns pelos outros e caminham juntos no dia a dia.", icon: "heart" },
      { title: "Fundamento bíblico", description: "Estudos e conversas baseados na Palavra de Deus sobre temas que afetam casamentos: comunicação, família, vocação e propósito conjunto.", icon: "book" },
    ],
  },
  {
    id: "oracao",
    name: "Grupos de Oração",
    tagline: "A oração que move o coração de Deus",
    description: "Intercessão, vigílias e encontros de oração que sustentam a vida espiritual da IBCL e alcançam Manaus com o poder de Deus.",
    overview: "A oração é o fundamento de tudo o que fazemos na IBCL. Nossos Grupos de Oração são espaços de intercessão, adoração e intimidade com Deus que acontecem regularmente ao longo da semana. Acreditamos que coisas extraordinárias acontecem quando a igreja ora com persistência e fé.",
    leaders: "Liderança pastoral",
    meetingInfo: "Regularmente — consulte a agenda",
    color: "#c0b10c",
    image: "https://images.unsplash.com/photo-1507692049790-de58290a4759?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1507692049790-de58290a4759?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1524508762098-d40de8a22fa0?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Quero saber mais sobre os Grupos de Oração da IBCL.",
    features: [
      { title: "Intercessão pela cidade", description: "Oramos por Manaus — seus bairros, líderes, famílias e necessidades. A oração é nossa primeira ação missional.", icon: "pray" },
      { title: "Intimidade com Deus", description: "Momentos de louvor, silêncio e busca que cultivam uma relação profunda e pessoal com Deus além dos cultos.", icon: "heart" },
      { title: "Comunidade de intercessores", description: "Um grupo de pessoas comprometidas em orar umas pelas outras e pelas necessidades da igreja e da cidade.", icon: "users" },
      { title: "Vigilância espiritual", description: "Vigílias e momentos especiais de oração que marcam a vida da congregação e alinham a direção da igreja com o coração de Deus.", icon: "shield" },
    ],
  },
  {
    id: "maturidade",
    name: "Maturidade Cristã",
    ageRange: "+60 anos",
    tagline: "Uma vida de sabedoria, fé e legado",
    description: "Comunidade especial para membros com mais de 60 anos — um espaço de cuidado, comunhão e valorização da experiência e sabedoria.",
    overview: "A Maturidade Cristã celebra que a fé não tem data de validade. É um ministério dedicado a membros com mais de 60 anos — pessoas que carregam décadas de história com Deus e têm muito a ensinar. Aqui encontram cuidado pastoral, amizades genuínas e oportunidades de continuar servindo e deixando legado.",
    leaders: "Evanildo e Ada",
    meetingInfo: "Regularmente — consulte a agenda",
    color: "#1e7b6d",
    image: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1920&q=80",
    secondImage: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=800&q=80",
    whatsappMessage: "Olá! Tenho interesse em participar da Maturidade Cristã da IBCL.",
    features: [
      { title: "Comunhão e amizade", description: "Encontros regulares para conversar, compartilhar histórias e fortalecer laços de amizade que enriquecem a vida na terceira idade.", icon: "users" },
      { title: "Cuidado pastoral", description: "Atenção especial para as necessidades espirituais, emocionais e práticas dos nossos membros mais experientes.", icon: "heart" },
      { title: "Transmissão de sabedoria", description: "Espaços onde a experiência de vida e de fé é valorizada, compartilhada e transmitida às novas gerações da IBCL.", icon: "crown" },
      { title: "Serviço e propósito", description: "Acreditamos que ninguém é velho demais para servir. Nossos membros contribuem com oração, mentoria e presença ativa na vida da igreja.", icon: "seedling" },
    ],
  },
];

export async function getDepartments(): Promise<Department[]> {
  return DEPARTMENTS_DATA;
}

export async function getDepartmentById(id: string): Promise<Department | null> {
  return DEPARTMENTS_DATA.find((d) => d.id === id) ?? null;
}
