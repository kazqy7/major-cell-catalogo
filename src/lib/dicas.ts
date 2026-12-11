/**
 * Dicas em vídeo da Major Cell. Cada uma vira a página /dicas/<slug>, com o vídeo de public/dicas/<slug>.mp4
 * e a capa de public/dicas/<slug>.webp. Os textos vêm das legendas dos posts do Instagram.
 */
export type Dica = {
  slug: string;
  /** Pergunta como a pessoa digita no Google. */
  title: string;
  /** Uma frase para a lista e para a descrição no Google. */
  summary: string;
  paragraphs: string[];
  tips?: string[];
  /** Assunto curto para a mensagem do WhatsApp. */
  topic: string;
  /** Data do post, para o Google. */
  date: string;
  /** Duração do vídeo em segundos. */
  seconds: number;
};

export const DICAS: Dica[] = [
  {
    slug: "nao-carrega",
    title: "iPhone não carrega ou carrega com falha?",
    summary: "Muitas vezes o culpado é fiapo de roupa preso na entrada de carga.",
    paragraphs: [
      "O fiapo junta no bolso e entra na entrada de carga junto com poeira e gordura das mãos. Cada vez que você coloca o carregador, empurra tudo para o fundo.",
      "Com o tempo vira uma massa dura e o carregador não encosta direito: o iPhone carrega só de um jeito, para e volta, ou não carrega.",
    ],
    tips: [
      "Não enfie alfinete nem palito: pode estragar a entrada.",
      "A limpeza certa é feita com ferramenta profissional, no microscópio.",
      "Faça uma limpeza a cada 6 meses.",
    ],
    topic: "iPhone que não carrega",
    date: "2026-12-11",
    seconds: 56,
  },
  {
    slug: "mancha-preta",
    title: "Mancha preta na tela do celular e o vidro sem nenhum risco?",
    summary: "A pancada passa pelo vidro sem trincar e atinge o painel por dentro.",
    paragraphs: [
      "Isso acontece muito depois de uma queda de quina. A tela tem camadas: por cima fica o vidro, onde você toca; logo atrás fica o painel, que forma a imagem.",
      "A pancada pode passar pelo vidro sem trincar nada e atingir o painel. A parte danificada para de mostrar imagem e vira aquela mancha preta, que às vezes ainda responde ao toque.",
      "Por isso trocar só o vidro não resolve: se o defeito está no painel, a mancha continua lá mesmo com o vidro novo.",
    ],
    topic: "mancha preta na tela",
    date: "2026-12-07",
    seconds: 65,
  },
  {
    slug: "bateria-inchada",
    title: "Por que a bateria do iPhone incha e levanta a tela?",
    summary: "Com calor e com o tempo, a bateria solta gás e incha como um balão.",
    paragraphs: [
      "Por dentro, a bateria é uma bolsinha selada com camadas e um líquido que leva a carga toda vez que você usa e carrega o celular.",
      "Com o calor e com o tempo, esse líquido vai se quebrando e solta gás. Como a bolsinha não tem por onde soltar esse gás, ela incha até empurrar a tela.",
      "O que mais estraga é o calor: sol, carro quente e jogar com o celular carregando.",
    ],
    tips: ["Se a tela começar a levantar, não aperte e pare de carregar: bateria inchada pode pegar fogo."],
    topic: "bateria inchada",
    date: "2026-12-08",
    seconds: 54,
  },
  {
    slug: "carga-100",
    title: "Deixar o iPhone carregando a noite toda em 100% estraga a bateria?",
    summary: "Ficar sempre em 100%, ainda mais com calor, desgasta a bateria mais rápido.",
    paragraphs: [
      "Carregar é empurrar o lítio de um lado da bateria para o outro. Em 100% ele fica apertado no máximo e a bateria trabalha na voltagem mais alta, e isso desgasta.",
      "Com calor é pior: cheia e quente, ela pode perder até um terço da capacidade em um ano. Deixar zerar também estressa a bateria. O ideal é ficar entre 20% e 80%.",
      "Chegar a 100% de vez em quando não tem problema. O que acaba com a bateria é o calor e viver nos extremos.",
    ],
    tips: [
      "iPhone 15 ou mais novo: Ajustes › Bateria › Carregamento › 80%.",
      "Modelos mais antigos: deixe ligado o Carregamento Otimizado.",
    ],
    topic: "bateria fraca",
    date: "2026-12-08",
    seconds: 80,
  },
  {
    slug: "tela-incell",
    title: "Tela incell no iPhone vale a pena?",
    summary: "Por fora parece igual à original, mas por dentro é outra tecnologia.",
    paragraphs: [
      "O iPhone vem com tela OLED, em que cada pontinho acende a própria luz. A incell é LCD: precisa de uma lâmpada atrás acesa o tempo todo.",
      "Por isso o preto fica cinza, as cores ficam lavadas, gasta mais bateria e às vezes esquenta. Ela também é mais grossa, fica levantada, tem borda maior e o toque fica mais lento.",
      "A incell serve para salvar os dados de um aparelho quebrado. Para o dia a dia, vale colocar OLED.",
    ],
    topic: "troca de tela",
    date: "2026-12-09",
    seconds: 61,
  },
  {
    slug: "agua-iphone",
    title: "Por que entra água no iPhone se ele aguenta até 6 metros?",
    summary: "O iPhone é resistente à água, não à prova d'água, e a vedação solta com o tempo.",
    paragraphs: [
      "A resistência foi testada em laboratório, com o aparelho novo e em água parada. Quem protege é uma cola que veda a tela.",
      "Cada queda, o calor e o tempo vão soltando essa cola. Aí a água do chuveiro, o vapor e o sabão acham a brecha. E a Apple não cobre isso na garantia.",
    ],
    tips: [
      "Se molhar: dê batidinhas com a entrada para baixo e deixe secar no ar.",
      "Nada de secador nem cotonete.",
      "Não carregue por pelo menos 5 horas.",
    ],
    topic: "iPhone molhado",
    date: "2026-12-09",
    seconds: 53,
  },
];

export const dicaBySlug = (slug: string) => DICAS.find((d) => d.slug === slug);

export const dicaMessage = (d: Pick<Dica, "topic">) =>
  `Olá! Vi a dica sobre ${d.topic} no site e quero uma avaliação grátis do meu celular.`;
