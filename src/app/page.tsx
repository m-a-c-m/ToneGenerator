import ToneGenerator from "@/components/ToneGenerator";
import { MdWaves } from "react-icons/md";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/tone-generator";
const EMBED_URL = process.env.NEXT_PUBLIC_EMBED_URL || "https://miguelacm.es/embed/tone-generator";

export const metadata = {
  title: "Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo",
  description:
    "Genera tonos de audio puros en 4 formas de onda (seno, cuadrada, sierra, triángulo), en cualquier frecuencia del rango audible humano (20-20.000Hz) y hasta 60 segundos de duración. Descarga en WAV.",
  alternates: { canonical: SITE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo",
  url: SITE_URL,
  description:
    "Genera tonos de audio puros en 4 formas de onda (seno, cuadrada, sierra, triángulo), en cualquier frecuencia del rango audible humano (20-20.000Hz) y hasta 60 segundos de duración. Descarga en WAV.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "4 formas de onda: seno, cuadrada, sierra, triángulo",
    "Rango de frecuencia completo 20Hz-20.000Hz",
    "Duración configurable hasta 60 segundos",
    "Descarga en formato WAV",
    "Generado con Web Audio API",
    "Sin registro",
    "Código abierto",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdWaves className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Generador de Tonos de Audio
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Genera tonos puros en cualquier frecuencia audible y forma de onda.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <ToneGenerator />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "〰️",
                title: "4 formas de onda",
                desc: "Seno, cuadrada, sierra y triángulo, cada una con un timbre y un uso distinto para pruebas de audio.",
              },
              {
                icon: "🎚️",
                title: "Rango audible completo",
                desc: "De 20Hz a 20.000Hz, todo el espectro que puede percibir el oído humano, sin tope artificial.",
              },
              {
                icon: "💾",
                title: "Descarga en WAV",
                desc: "Genera y descarga el tono como archivo WAV para usarlo donde necesites, hasta 60 segundos de duración.",
              },
            ].map((item) => (
              <div
                key={item.icon}
                className="glass rounded-xl border border-border/15 p-5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Cómo generar un tono de audio
            </h2>
            <ol className="space-y-3">
              {[
                { n: 1, text: "Elige la forma de onda: seno, cuadrada, sierra o triángulo." },
                { n: 2, text: "Ajusta la frecuencia en Hz que necesitas." },
                { n: 3, text: "Ajusta la duración del tono, hasta 60 segundos." },
                { n: 4, text: "Reproduce o descarga el archivo WAV generado." },
              ].map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {step.n}
                  </span>
                  <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-white">Preguntas frecuentes</h2>
            {[
              {
                q: "¿Para qué sirve un generador de tonos de audio?",
                a: "Se usa para pruebas de calibración de altavoces y auriculares, tests de audición, sonidos de referencia para afinación, y comprobaciones técnicas de equipos de sonido.",
              },
              {
                q: "¿Qué rango de frecuencias cubre?",
                a: "Todo el rango audible humano, de 20Hz a 20.000Hz, sin ningún límite artificial impuesto por la herramienta.",
              },
              {
                q: "¿Qué diferencia hay entre las 4 formas de onda?",
                a: "El seno es un tono puro sin armónicos, la cuadrada y la sierra tienen un timbre más brillante y rico en armónicos (usados en síntesis), y el triángulo queda a medio camino, más suave que la cuadrada.",
              },
              {
                q: "¿En qué formato se descarga el tono?",
                a: "En WAV, formato sin pérdida ideal para usos técnicos y de calibración.",
              },
              {
                q: "¿Hay un límite de duración?",
                a: "Hasta 60 segundos por generación.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-border/20 bg-white/3 p-5"
              >
                <h3 className="mb-2 font-medium text-white">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">
              Integra el generador de tonos en tu web
            </h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este generador en cualquier web con un simple iframe.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${EMBED_URL}" width="100%" height="700" style="border:none;border-radius:12px;" title="Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">
                Enlace con atribución (recomendado para backlink):
              </p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${SITE_URL}" target="_blank" rel="noopener">Generador de tonos de audio gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
