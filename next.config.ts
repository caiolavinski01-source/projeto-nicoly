import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // 90 para as fotografias de destaque (Hero/Sobre); 75 continua sendo o padrão
  images: { qualities: [75, 90] },
}

export default nextConfig
