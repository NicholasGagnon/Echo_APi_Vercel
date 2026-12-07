/*
  INFO PAGE — Portfolio Vecteezy (Kelsie, 7 déc. 01:18)
  Page : /vecteezy
  URL : https://echosai.ca/vecteezy
  Titre : Vecteezy
  Contenu : portfolio EchoAi pour la candidature contributeur Vecteezy —
  présentation courte (artiste numérique : textures et illustrations)
  + galerie de 10 images avec un titre chacune.
  7 déc. 01:44 : les 10 images sont dans le dossier Creative/Vecteezy
  (il y en avait 11 — Porcelaine Cream retirée par Kelsie, elle l'aime pas).
  1. Ivory Paper — Fern Relief (4000x5600)
  2. Light Concrete — Turquoise Paint and Rust (5600x4000)
  3. Clear Water Stream — Blond Sand (4000x5600)
  4. Autumn Forest — Misty Trail (4000x5600)
  5. Anthracite Granite — Oxidized Copper (4000x5600)
  6. Urban Bridge — Blue Hour (5600x4000)
  7. Clear Stream — Limestone Rocks (4000x5600)
  8. Luxurious Living Room — Travertine and Linen (4000x5600)
  9. Frosted Fir — Fresh Snow (4000x5600)
  10. Alpine Valley — Winding River (5600x4000)
  Cream Porcelain — Blue Enamel RETIRÉE par Kelsie le 7 déc. 01:41
  (« j'aime pas ») : pas sur la page, fichier renommé
  « a supprimer — … » dans public/ (à vider par Nico/Kelsie).
  Images : public/vecteezy-*.jpg (4000x5600 ou 5600x4000, sRGB, JPG)
  Spécifications (requirements.txt, dossier Creative/Vecteezy) : 100 %
  photoréaliste, pas de texte/logo/personne, espace pour le texte,
  4000x5600 px (22,4 MP, < 25 MP), sRGB, < 50 Mo.
  7 déc. 02:00 : plan corrigé avec Kelsie — PAS DE DOUBLONS : la page
  affiche les ORIGINAUX (67 Mo) et le bouton « Download Original »
  télécharge l'original complet (jamais une version réduite). Les
  aperçus légers (*-preview.jpg) et les copies dans public/vecteezy/
  sont des doublons → tous renommés « a supprimer — … » (30 fichiers,
  à vider par Nico/Kelsie). Images : public/vecteezy-*.jpg à la racine
  de public/ seulement.
  Formats (Kelsie, 7 déc. 01:41) : portrait 4000x5600 (5:7) ET paysage
  5600x4000 (7:5) — chaque image porte ses propres dimensions dans
  le tableau `textures` (champs width/height).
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
        url: "https://echosai.ca/vecteezy-ivory-paper-fern.jpg",
        width: 4000,
        height: 5600,
        alt: "Ivory Paper — Fern Relief texture",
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
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Ivory Paper — Fern Relief",
    style:
      "Ivory paper with a delicate fern relief — soft, organic, warm. A quiet background that lets the design speak.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-light-concrete-rust.jpg",
    alt: "Light Concrete — Turquoise Paint and Rust texture, peeling turquoise paint over rust-orange on pale concrete",
    width: 5600,
    height: 4000,
    collection: "Texture Collection",
    title: "Light Concrete — Turquoise Paint and Rust",
    style:
      "Pale concrete with peeling turquoise paint over rust-orange — raw, weathered, with a wide clean area for text.",
    specs: "5600 × 4000 px · 7:5 · sRGB JPG",
  },
  {
    src: "/vecteezy-clear-water-sand.jpg",
    alt: "Clear Water Stream — Blond Sand texture, a thin stream of clear water crossing warm blond sand",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Clear Water Stream — Blond Sand",
    style:
      "A thin stream of clear water crossing warm blond sand — calm, bright, with plenty of open space.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-autumn-forest-trail.jpg",
    alt: "Autumn Forest — Misty Trail, a misty autumn trail under birch and maple with red and gold leaves",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Autumn Forest — Misty Trail",
    style:
      "A misty autumn trail under birch and maple — red and gold leaves, soft fog, quiet and atmospheric.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-anthracite-granite-copper.jpg",
    alt: "Anthracite Granite — Oxidized Copper texture, dark anthracite granite with a whisper of oxidized copper green",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Anthracite Granite — Oxidized Copper",
    style:
      "Dark anthracite granite with a whisper of oxidized copper green — deep, elegant, a perfect dark background.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-urban-bridge-blue-hour.jpg",
    alt: "Urban Bridge — Blue Hour, a cable-stayed bridge glowing at blue hour over calm water with a city skyline",
    width: 5600,
    height: 4000,
    collection: "Texture Collection",
    title: "Urban Bridge — Blue Hour",
    style:
      "A cable-stayed bridge glowing at blue hour over calm water — deep blue sky, warm lights, city skyline behind.",
    specs: "5600 × 4000 px · 7:5 · sRGB JPG",
  },
  {
    src: "/vecteezy-clear-stream-limestone.jpg",
    alt: "Clear Stream — Limestone Rocks, crystal-clear turquoise water flowing over pale limestone rocks",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Clear Stream — Limestone Rocks",
    style:
      "Crystal-clear turquoise water flowing over pale limestone rocks — fresh, bright, naturally detailed.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-living-room-travertine.jpg",
    alt: "Luxurious Living Room — Travertine and Linen, a sunlit living room in travertine and linen with a lit fireplace",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Luxurious Living Room — Travertine and Linen",
    style:
      "A sunlit living room in travertine and linen — warm neutrals, a lit fireplace, calm luxury.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-frosted-fir-snow.jpg",
    alt: "Frosted Fir — Fresh Snow, a frosted fir branch resting on fresh snow",
    width: 4000,
    height: 5600,
    collection: "Texture Collection",
    title: "Frosted Fir — Fresh Snow",
    style:
      "A frosted fir branch resting on fresh snow — pure white, quiet, with generous open space.",
    specs: "4000 × 5600 px · 5:7 · sRGB JPG",
  },
  {
    src: "/vecteezy-alpine-valley-river.jpg",
    alt: "Alpine Valley — Winding River, an alpine valley seen from above with a winding river through green meadows",
    width: 5600,
    height: 4000,
    collection: "Texture Collection",
    title: "Alpine Valley — Winding River",
    style:
      "An alpine valley seen from above — a winding river through green meadows, layered blue ridges fading into the distance.",
    specs: "5600 × 4000 px · 7:5 · sRGB JPG",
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
          specifications — portrait 4000 × 5600 px or landscape 5600 ×
          4000 px, sRGB. Click Download Original under each texture to
          save the full-resolution file.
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
                  width={t.width}
                  height={t.height}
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
                <a
                  href={t.src}
                  download={t.src.split("/").pop()}
                  className="inline-block mt-3 bg-[#E8112D] text-white font-bold px-4 py-2 rounded-lg"
                >
                  Download Original
                </a>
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
          <li>Portrait 5:7 or landscape 7:5 — 4000 × 5600 px or 5600 × 4000 px, 22.4 MP</li>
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
