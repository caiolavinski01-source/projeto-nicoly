// Dados confirmados no perfil público @dra.nicolycampos (bio, nov/2026).
// Não adicionar formação, endereços ou números sem confirmação da profissional.
export const site = {
  name: "Dra. Nicoly Campos",
  role: "Biomédica Esteta",
  specialty: "Rejuvenescimento Facial e Corporal",
  locations: ["São José dos Campos", "Paraibuna"],
  whatsapp: "https://wa.me/message/BXQGNU22LNDHH1",
  instagram: "https://www.instagram.com/dra.nicolycampos/",
  instagramHandle: "@dra.nicolycampos",
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Tratamentos", href: "#tratamentos" },
    { label: "Resultados", href: "#resultados" },
    { label: "Contato", href: "#contato" },
  ],
  // Procedimentos identificados no perfil: Botox (posts), microagulhamento (hashtag em post),
  // rejuvenescimento facial e corporal (bio) e Power Lipo (divulgado no perfil).
  // Preenchimento e bioestimuladores ainda não confirmados — não incluir sem confirmação.
  treatments: [
    "Toxina botulínica",
    "Microagulhamento",
    "Rejuvenescimento facial",
    "Rejuvenescimento corporal",
    "Power Lipo",
  ],
  // Vídeo de apresentação: ainda não fornecido. Ao receber, salvar em public/videos/
  // e preencher o caminho (ex.: "/videos/apresentacao-dra-nicoly.mp4").
  presentationVideo: null as string | null,
} as const
