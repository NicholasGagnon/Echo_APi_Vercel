/*
  INFO PAGE — Portfolio Vecteezy (Kelsie, 7 déc. 01:18)
  Page : /vecteezy
  URL : https://echosai.ca/vecteezy
  Titre : Vecteezy
  Contenu : portfolio EchoAi pour la candidature contributeur Vecteezy —
  présentation courte (artiste numérique : textures et illustrations)
  + galerie de 10 images avec un titre chacune.
  7 déc. : 2 images prêtes seulement (dossier Creative/Vecteezy dans la boîte) —
  les 8 autres s'ajoutent dans le tableau `textures` quand elles sont prêtes.
  1. Ivory Paper — Fern Relief (Papier_Ivoire_Fougere_Relief.jpg)
  2. Cream Porcelain — Blue Enamel (Porcelaine_Creme_Email_Bleu.jpg)
  Images : public/vecteezy-ivory-paper-fern.jpg,
  public/vecteezy-cream-porcelain-blue.jpg (4000x5600, 5:7, sRGB, JPG)
  Spécifications (requirements.txt, dossier Creative/Vecteezy) : 100 %
  photoréaliste, pas de texte/logo/personne, espace pour le texte,
  4000x5600 px (22,4 MP, < 25 MP), sRGB, < 50 Mo.
  Auteur : Nicholas Gagnon (nicogag6). Page en anglais : le public visé
  est le programme de contributeurs Vecteezy.
  Design : même gabarit que /portfolio-echoai — page blanche, ligne rouge,
  badge Portfolio, signature Nicholas Gagnon. Neutre : aucune marque
  EMPIRE BUSINESS (c'est un portfolio EchoAi pour Vecteezy).
*/
import React from "react";

export const metadata = {
  title: "Vecteezy | EchoAi Portfolio",
  description:
    "EchoAi — digital artist. Photorealistic textures and illustrations for designers: clean backgrounds with room for your text and graphics.",
  openGraph: {
    title: "Vecteezy | EchoAi Portfolio",
    description:
      "EchoAi — digital artist. Photorealistic textures and illustrations for designers: clean backgrounds with room for your text and graphics.",
    url: "https://echosai.ca/vecteezy",
    siteName: "EchoAI",
    images: [
      {
        url: "https://echosai.ca/vecteezy-cream-porcelain-blue.jpg",
        width: 4000,
        height: 5600,
        alt: "Cream Porcelain — Blue Enamel texture",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const textures = [
  {
    src: "/vecteezy-ivory-paper-fern.jpg",
    alt: "Ivory Paper — Fern Relief texture, soft fern relief on ivory paper",
    collection: "Texture Collection",
    title: "Ivory Paper — Fern Relief",
    style:
      "Ivory paper with a delicate fern relief — soft, organic, warm. A quiet background that lets the design speak.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-cream-porcelain-blue.jpg",
    alt: "Cream Porcelain — Blue Enamel texture, cream porcelain with a soft blue enamel wash",
    collection: "Texture Collection",
    title: "Cream Porcelain — Blue Enamel",
    style:
      "Cream porcelain with a soft blue enamel wash along the base — wide open space on top for text and graphics.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
];

export default function VecteezyPortfolio() {
  return (
    <div className="space-y-6">
      {/* HERO — blanc, rouge vif (même gabarit que /portfolio-echoai) */}
      <section className="rounded-2xl p-6 sm:p-10 space-y-5 bg-white border border-slate-200 shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#E8112D] text-white px-2.5 py-1 rounded">
          Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-slate-950">
          Vecteezy
        </h1>
        <div className="h-1 w-24 bg-[#E8112D] rounded" />
        <p className="text-lg text-slate-700 max-w-2xl">
          EchoAi is a digital artist creating photorealistic textures and
          illustrations for graphic designers — clean, versatile backgrounds
          made to be used, with room for text, logos and layouts.
        </p>
        <p className="text-base text-slate-600 max-w-2xl">
          By Nicholas Gagnon. Textures built to Vecteezy contributor
          specifications — 4000 × 5600 px, 5:7, sRGB.
        </p>
      </section>

      {/* WHAT ECHOAI CREATES */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 border-l-4 border-l-[#E8112D] shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          What EchoAi creates
        </h2>
        <p className="text-lg text-slate-700">
          Photorealistic textures and illustrations, made for designers. Every
          image is a real, usable background: no text, no logos, no people —
          just clean surfaces with generous copy space.
        </p>
        <p className="text-lg text-slate-700">
          Each texture is made to look like a real photograph — edge-to-edge
          sharp, natural light, true micro-texture. No illustration look, no
          CGI, no fantasy.
        </p>
      </section>

      {/* THE TEXTURES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-white px-1">
          The textures
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {textures.map((t) => (
            <article
              key={t.title}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="bg-white p-3">
                <img
                  src={t.src}
                  alt={t.alt}
                  width={4000}
                  height={5600}
                  loading="lazy"
                  className="w-full h-auto border-4 border-[#E8112D]"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E8112D]">
                  {t.collection}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {t.title}
                </h3>
                <p className="text-base text-slate-600">{t.style}</p>
                <p className="text-base text-slate-500">{t.specs}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 border-l-4 border-l-[#E8112D] shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          What&apos;s inside each texture
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>Photorealistic — indistinguishable from a real photograph</li>
          <li>No text, no logos, no watermarks, no people</li>
          <li>Generous copy space for text and graphics</li>
          <li>Vertical 5:7 — 4000 × 5600 px, 22.4 MP</li>
          <li>sRGB JPG, high quality, under 50 MB</li>
          <li>No borders or frames</li>
        </ul>
      </section>

      {/* FOOTER NOTE */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <p className="text-lg text-slate-700">
          Portfolio by Nicholas Gagnon. These textures were created for the
          Vecteezy contributor programme.
        </p>
      </section>
    </div>
  );
}
