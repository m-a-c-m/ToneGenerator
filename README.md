# 〰️ Tone Generator — Generador de tonos puros

**Free Audio Tone Generator.** Generate pure audio tones in 4 waveforms (sine, square, sawtooth, triangle), across the full human-audible frequency range (20-20,000Hz) and up to 60 seconds, downloadable as WAV. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/tone-generator](https://miguelacm.es/tools/tone-generator)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **4 formas de onda / 4 waveforms:** sine, square, sawtooth, triangle
- **Rango completo / Full range:** 20Hz to 20,000Hz, the entire audible spectrum
- **Descarga WAV / WAV download:** up to 60 seconds per tone
- **Web Audio API:** generated natively, no external dependencies
- **Sin servidor / Zero server:** Everything runs in the browser — nothing is ever uploaded
- **Embebible / Embeddable:** Use it as an iframe on any website
- **Open source:** MIT license, use it freely

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/ToneGenerator.git
cd ToneGenerator
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/tone-generator
NEXT_PUBLIC_EMBED_URL=https://miguelacm.es/embed/tone-generator
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://miguelacm.es/embed/tone-generator"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Generador de Tonos de Audio Online Gratis — Seno, Cuadrada, Sierra, Triángulo — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/tone-generator" target="_blank" rel="noopener">
  Generador de tonos de audio gratis por MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + SSG |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
