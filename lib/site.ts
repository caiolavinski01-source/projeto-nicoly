// Dados factuais confirmados no perfil público @dra.nicolycampos (bio, nov/2026).
// Não adicionar formação, registro, endereço ou número sem confirmação da profissional.

export type Photo = { src: string; alt: string; width: number; height: number }

export type Treatment = {
  name: string
  // opcionais: preencher somente com material/texto fornecido pela Dra. Nicoly
  description?: string
  photo?: Photo
}

/** Um resultado: comparação antes/depois (before + after) ou foto única de resultado (só after). */
export type ResultItem = {
  label: string
  layout: "tall" | "wide" | "feature" | "square" // tamanho na grade da seção
  aspect: string // proporção do quadro (CSS aspect-ratio)
  position?: string // object-position comum às duas fotos
  before?: Photo
  after: Photo
}
export type ResultGroup = {
  title: string
  highlight?: boolean
  items: ResultItem[]
}
export type Testimonial = { quote: string; author: string }

// Endereço oficial informado pela profissional (dez/2026) — não alterar sem confirmação.
// Usado na quarta dobra (Localização) e no slide 2 da Hero (consultório).
const location = {
  building: "Edifício Sun Tower",
  street: "Av. Salmão, 663 – Parque Residencial Aquarius",
  city: "São José dos Campos – SP",
  cep: "12246-260",
  // Prédio "Sun Tower" no OpenStreetMap (way 657405562), nº 663 da Av. Salmão — centro do edifício.
  coords: [-23.2195045, -45.9042339] as [number, number],
  // Google Maps (URL oficial de rotas): abre o app no celular e uma nova aba no computador.
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Edifício Sun Tower, Av. Salmão, 663 - Parque Residencial Aquarius, São José dos Campos - SP, 12246-260"
  )}`,
}

export const site = {
  name: "Dra. Nicoly Campos",
  firstName: "Nicoly",
  lastName: "Campos",
  role: "Biomédica Esteta",
  specialty: "Rejuvenescimento facial e corporal",
  locations: ["São José dos Campos", "Paraibuna"],
  whatsapp: "https://wa.me/message/BXQGNU22LNDHH1",
  instagram: "https://www.instagram.com/dra.nicolycampos/",
  instagramHandle: "@dra.nicolycampos",
  // Registro profissional (ex.: "CRBM-1 00000") — obrigatório na publicidade; aguardando a profissional.
  registry: null as string | null,

  portrait: {
    src: "/images/nicoly-retrato.jpg",
    alt: "Retrato da Dra. Nicoly Campos, de cabelos longos e blusa preta, sorrindo",
    width: 1075,
    height: 1439,
  } satisfies Photo,

  // Foto da primeira dobra. Original (617×835) em materiais/originais/nicoly-hero-original.webp;
  // aqui, Lanczos 2x + nitidez leve (sem IA, sem alterar cor ou traços). Trocar pelo arquivo em alta assim que houver.
  heroPortrait: {
    src: "/images/nicoly-hero.webp",
    alt: "Dra. Nicoly Campos de blusa verde e colar dourado no consultório, sorrindo",
    width: 1234,
    height: 1670,
  } satisfies Photo,

  // Slide 2 da primeira dobra: o consultório.
  clinic: {
    photo: {
      src: "/images/consultorio.webp",
      alt: "Consultório da Dra. Nicoly Campos: painel de madeira ripada com o letreiro dourado iluminado, mesa branca e cadeiras",
      width: 1311,
      height: 1112,
    } satisfies Photo,
    // Endereço oficial (mesmo da Localização); aparece no slide junto com o botão "Como chegar".
    // espaços inquebráveis em "– SP" para a sigla não ficar sozinha numa linha
    address:
      `${location.building}, ${location.street}, ${location.city.replace(" – ", "\u00a0–\u00a0")}` as
        string | null,
    // Rota no Google Maps: a mesma do botão da Localização (null = busca pelo endereço).
    mapsUrl: location.directions as string | null,
  },

  location,

  // Procedimentos identificados no perfil: toxina botulínica (posts), microagulhamento (hashtag),
  // rejuvenescimento facial e corporal (bio) e Power Lipo (divulgado no perfil).
  treatments: [
    { name: "Toxina botulínica" },
    { name: "Microagulhamento" },
    { name: "Rejuvenescimento facial" },
    { name: "Rejuvenescimento corporal" },
    { name: "Power Lipo" },
  ] as Treatment[],

  // Slots de conteúdo: cada seção só aparece na página quando tiver material real.
  // Vídeo: salvar em public/videos/ e informar { src, poster }.
  presentationVideo: null as { src: string; poster?: string } | null,
  // Seção "Sobre mim": as quatro fotografias oficiais (originais em materiais/originais/sobre-*).
  // position = object-position de cada foto (cabeça sempre inteira); origin = ponto de onde o zoom lento parte (perto do rosto, para não empurrar a cabeça para fora).
  aboutPhotos: [
    {
      src: "/images/sobre/01-apresentacao.webp",
      alt: "Dra. Nicoly Campos de jaleco branco diante do espelho do consultório, sorrindo",
      width: 912,
      height: 1286,
      position: "50% 0%", // cabeça encosta no topo do original
      origin: "50% 5%",
    },
    {
      src: "/images/sobre/02-atendimento.webp",
      alt: "Dra. Nicoly Campos de jaleco e luvas atendendo um paciente reclinado na poltrona",
      width: 972,
      height: 1646,
      position: "50% 10%",
      origin: "45% 15%",
    },
    {
      src: "/images/sobre/03-procedimento.webp",
      alt: "Dra. Nicoly Campos realizando um procedimento facial em uma paciente deitada na maca",
      width: 976,
      height: 1490,
      position: "50% 60%",
      origin: "65% 40%",
      fade: "10%", // Nicoly fica no terço direito da foto: degradê só na borda
    },
    {
      src: "/images/sobre/04-espelho.webp",
      alt: "Dra. Nicoly Campos de colete branco tirando uma selfie no espelho ao lado de uma mulher de óculos, as duas sorrindo",
      width: 1636,
      height: 1734,
      position: "56% 0%", // enquadra os dois rostos; braços nas bordas ficam de fora
      origin: "50% 10%",
      fade: "10%", // rosto da acompanhante perto da borda direita: degradê estreito
    },
  ] satisfies (Photo & { position: string; origin: string; fade?: string })[],
  // Antes e depois: somente com autorização por escrito das pacientes (confirmar antes de publicar).
  // Fotos recortadas dos originais em materiais/originais/resultados/ (cada comparação = uma paciente),
  // Lanczos 2x + nitidez leve, sem IA. Nomes = região da foto; não nomear procedimentos sem confirmação.
  // Perfil masculino: antes/depois deduzido das fotos (rugas ao sorrir = antes) — confirmar com a profissional.
  // Grupo "Outros resultados faciais" entra aqui quando houver fotos que não sejam faciais nem labiais.
  results: [
    {
      title: "Rejuvenescimento facial",
      items: [
        {
          label: "Perfil · feminino",
          layout: "tall",
          aspect: "372 / 702",
          before: {
            src: "/images/resultados/perfil-feminino-antes.webp",
            alt: "Perfil de paciente sorrindo, antes do procedimento",
            width: 744,
            height: 1404,
          },
          after: {
            src: "/images/resultados/perfil-feminino-depois.webp",
            alt: "Perfil de paciente sorrindo, depois do procedimento",
            width: 720,
            height: 1404,
          },
        },
        {
          label: "Perfil · masculino",
          layout: "tall",
          aspect: "2 / 3",
          position: "70% 40%",
          before: {
            src: "/images/resultados/perfil-masculino-antes.webp",
            alt: "Perfil de paciente sorrindo, região dos olhos, antes do procedimento",
            width: 866,
            height: 1134,
          },
          after: {
            src: "/images/resultados/perfil-masculino-depois.webp",
            alt: "Perfil de paciente sorrindo, região dos olhos, depois do procedimento",
            width: 802,
            height: 1336,
          },
        },
        {
          label: "Região facial · feminino",
          layout: "tall",
          aspect: "360 / 717",
          before: {
            src: "/images/resultados/regiao-facial-antes.webp",
            alt: "Rosto de paciente em três quartos, antes do procedimento",
            width: 720,
            height: 1434,
          },
          after: {
            src: "/images/resultados/regiao-facial-depois.webp",
            alt: "Rosto de paciente em três quartos, depois do procedimento",
            width: 714,
            height: 1434,
          },
        },
        {
          label: "Região frontal · feminino",
          layout: "wide",
          aspect: "752 / 360",
          before: {
            src: "/images/resultados/testa-feminino-antes.webp",
            alt: "Testa de paciente contraindo a expressão, antes do procedimento",
            width: 1504,
            height: 742,
          },
          after: {
            src: "/images/resultados/testa-feminino-depois.webp",
            alt: "Testa de paciente contraindo a expressão, depois do procedimento",
            width: 1504,
            height: 690,
          },
        },
        {
          label: "Região frontal · masculino",
          layout: "wide",
          aspect: "21 / 9",
          before: {
            src: "/images/resultados/testa-masculino-antes.webp",
            alt: "Testa de paciente contraindo a expressão, antes do procedimento",
            width: 1706,
            height: 666,
          },
          after: {
            src: "/images/resultados/testa-masculino-depois.webp",
            alt: "Testa de paciente contraindo a expressão, depois do procedimento",
            width: 1706,
            height: 706,
          },
        },
      ],
    },
    {
      title: "Procedimentos labiais",
      highlight: true,
      items: [
        {
          label: "Lábios · antes e depois",
          layout: "feature",
          aspect: "668 / 430",
          before: {
            src: "/images/resultados/labios-c-antes.webp",
            alt: "Close-up dos lábios de paciente, antes do procedimento",
            width: 1336,
            height: 866,
          },
          after: {
            src: "/images/resultados/labios-c-depois.webp",
            alt: "Close-up dos lábios de paciente, depois do procedimento",
            width: 1336,
            height: 850,
          },
        },
        {
          label: "Lábios · antes e depois",
          layout: "feature",
          aspect: "705 / 346",
          before: {
            src: "/images/resultados/labios-d-antes.webp",
            alt: "Close-up dos lábios de paciente, antes do procedimento",
            width: 1410,
            height: 688,
          },
          after: {
            src: "/images/resultados/labios-d-depois.webp",
            alt: "Close-up dos lábios de paciente, depois do procedimento",
            width: 1410,
            height: 694,
          },
        },
        {
          label: "Lábios · resultado",
          layout: "square",
          aspect: "1 / 1",
          after: {
            src: "/images/resultados/labios-close-a.webp",
            alt: "Close-up dos lábios de paciente depois do procedimento",
            width: 1730,
            height: 1734,
          },
        },
        {
          label: "Lábios · resultado",
          layout: "square",
          aspect: "1 / 1",
          after: {
            src: "/images/resultados/labios-close-b.webp",
            alt: "Close-up dos lábios de outra paciente depois do procedimento",
            width: 1732,
            height: 1730,
          },
        },
      ],
    },
  ] satisfies ResultGroup[] as ResultGroup[],
  // Fotografias reais do consultório.
  clinicPhotos: [] as Photo[],
  // Depoimentos reais, com autorização.
  testimonials: [] as Testimonial[],
}
