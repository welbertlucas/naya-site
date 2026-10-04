import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Caminhos do sistema que alguém pode digitar no domínio do site vão para o app.
  async redirects() {
    return ["login", "demo", "privacidade", "painel"].map((p) => ({
      source: `/${p}/:rest*`,
      destination: `https://app.naya.ia.br/${p}/:rest*`,
      permanent: false,
    }));
  },
};

export default nextConfig;
