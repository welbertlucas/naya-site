import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], weight: ["400", "500"] });

const DESCRIPTION = "A Naya é a atendente de IA que responde no WhatsApp com o que você ensinou, agenda, lembra e volta a falar com quem sumiu. Para clínicas, estéticas, academias, salões e pousadas.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.naya.ia.br"),
  title: { default: "Naya.ia: a atendente de IA do seu negócio", template: "%s · Naya.ia" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Naya.ia", title: "Naya.ia: a atendente de IA do seu negócio", description: DESCRIPTION, url: "https://www.naya.ia.br" },
  twitter: { card: "summary_large_image", title: "Naya.ia: a atendente de IA do seu negócio", description: DESCRIPTION },
};
export const viewport: Viewport = { themeColor: "#12123a", colorScheme: "dark light" };

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Naya.ia",
  url: "https://www.naya.ia.br",
  logo: "https://www.naya.ia.br/naya-mark.png",
  description: DESCRIPTION,
  email: "dev@naya.ia.br",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${newsreader.variable} h-full antialiased`}>
      <body data-tempo="noite" className="min-h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        {children}
      </body>
    </html>
  );
}
