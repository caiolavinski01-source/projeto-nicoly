// Dados factuais confirmados no perfil público @dra.nicolycampos (bio, nov/2026).
// Não adicionar formação, registro, endereço ou número sem confirmação da profissional.

export type Photo = { src: string; alt: string; width: number; height: number }

export type Treatment = {
  name: string
  // opcionais: preencher somente com material/texto fornecido pela Dra. Nicoly
  description?: string
  photo?: Photo
}

export type Result = { treatment: string; before: Photo; after: Photo }
export type Testimonial = { quote: string; author: string }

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
  // Segunda fotografia para a seção Sobre (opcional).
  aboutPhoto: null as Photo | null,
  // Antes e depois: somente com autorização por escrito das pacientes.
  results: [] as Result[],
  // Fotografias reais do consultório.
  clinicPhotos: [] as Photo[],
  // Depoimentos reais, com autorização.
  testimonials: [] as Testimonial[],
}
