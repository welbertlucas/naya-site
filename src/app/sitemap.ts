import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.naya.ia.br", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.naya.ia.br/privacidade", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://www.naya.ia.br/desenvolvedores", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://www.naya.ia.br/integracoes", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://www.naya.ia.br/trabalhe-conosco", changeFrequency: "yearly", priority: 0.2 },
  ];
}
