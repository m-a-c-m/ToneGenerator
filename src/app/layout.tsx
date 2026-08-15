import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/tone-generator";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo",
    template: "%s | Tone Generator",
  },
  description:
    "Genera tonos de audio puros en 4 formas de onda (seno, cuadrada, sierra, triángulo), en cualquier frecuencia del rango audible humano (20-20.000Hz) y hasta 60 segundos de duración. Descarga en WAV.",
  keywords: [
    "generador de tonos online gratis",
    "tone generator online",
    "generador de frecuencias audio",
    "sine wave generator online",
    "generador de pitido frecuencia",
    "test de audio frecuencias online",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo",
    description:
      "Genera tonos de audio en 4 formas de onda y cualquier frecuencia audible, descargables en WAV. Por MACM.",
    url: SITE_URL,
    siteName: "Tone Generator — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo",
    description: "Generador de tonos de audio: seno, cuadrada, sierra, triángulo. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/ToneGenerator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
