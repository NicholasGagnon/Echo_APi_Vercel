/*
  INFO PAGE — Portfolio EchoArt pour Art Press Zone (brief Creative, 16 dec. 2026)
  Page : /portfolio-echoart
  URL : https://echosai.ca/portfolio-echoart
  But : lien portfolio a coller dans le formulaire artiste partenaire
  d'Art Press Zone (https://artpresszone.ca/vous-etes-artiste/).
  Contenu : 12 designs d'EchoArt (Nicholas Gagnon, Longueuil) —
  7 grands visuels verticaux 4000x5600 (dos de chandail, posters) et
  5 designs transparents decoupes nets 3500x4200 RGBA (devant, tasses).
  Images web optimisees dans public/portfolio-echoart/ ; les originaux
  pleine qualite restent dans la boite (Carte/portefolio artpresszone),
  jamais servis tels quels. Mockups composes a partir des originaux.
  Page en francais (marche d'Art Press Zone), titres d'oeuvres en anglais.
  Design lumineux et joyeux, pas le noir/rouge EMPIRE BUSINESS.
*/
import React from "react";

export const metadata = {
  title: "EchoArt — Portfolio designs prêts à imprimer",
  description:
    "EchoArt, artiste québécois : illustrations lumineuses et designs prêts pour impression DTF et UV DTF. Grands visuels 4000x5600 et designs transparents découpés nets 3500x4200, 300 DPI.",
  openGraph: {
    title: "EchoArt — Portfolio designs prêts à imprimer",
    description:
      "Illustrations lumineuses et designs prêts pour impression DTF et UV DTF, par Nicholas Gagnon (EchoArt), artiste québécois.",
    url: "https://echosai.ca/portfolio-echoart",
    siteName: "EchoBooks",
    images: [
      {
        url: "https://echosai.ca/portfolio-echoart/mockup-tshirt-noir.jpg",
        width: 1400,
        height: 1600,
        alt: "Design EchoArt imprimé au dos d'un t-shirt noir",
      },
    ],
    locale: "fr_CA",
    type: "website",
  },
};

const mockups = [
  {
    src: "/portfolio-echoart/mockup-tshirt-noir.jpg",
    alt: "Grand visuel EchoArt imprimé au dos d'un t-shirt noir",
    title: "Dos de t-shirt noir",
    text: "Grand visuel vertical, couleurs saturées qui ressortent sur fond foncé.",
  },
  {
    src: "/portfolio-echoart/mockup-hoodie-gris.jpg",
    alt: "Grand visuel EchoArt imprimé sur un hoodie gris",
    title: "Hoodie gris",
    text: "Format dos prêt à imprimer, sans retouche.",
  },
  {
    src: "/portfolio-echoart/mockup-tasse.jpg",
    alt: "Design transparent EchoArt sur une tasse isothermique",
    title: "Tasse isothermique",
    text: "Design transparent découpé net, parfait pour l'UV DTF.",
  },
  {
    src: "/portfolio-echoart/mockup-devant-chandail.jpg",
    alt: "Design transparent EchoArt sur le devant d'un chandail crème",
    title: "Devant de chandail",
    text: "Aucun effet placard : le design épouse le vêtement.",
  },
];

const grandsVisuels = [
  { src: "/portfolio-echoart/lavande-origami.jpg", title: "Lavender Origami", alt: "Grue origami violette qui s'envole d'un verre de lavande" },
  { src: "/portfolio-echoart/hibou-branches.jpg", title: "Owl in the Branches", alt: "Visage de hibou formé par des branches au coucher du soleil" },
  { src: "/portfolio-echoart/bille-marais-rose.jpg", title: "Pink Marsh Globe", alt: "Bille de verre sur un marais rose avec un petit pont" },
  { src: "/portfolio-echoart/creme-menthe-arctique.jpg", title: "Arctic Mint Cream", alt: "Vague de crème menthe arctique sur un océan turquoise" },
  { src: "/portfolio-echoart/sel-rose-dauphin.jpg", title: "Pink Salt Dolphin", alt: "Dauphin qui plonge dans une vague de sel rose" },
  { src: "/portfolio-echoart/mandarine-port.jpg", title: "Tangerine Harbour", alt: "Petit port lumineux à l'intérieur d'une mandarine" },
  { src: "/portfolio-echoart/canne-soda-laptop.jpg", title: "Soda Splash Laptop", alt: "Canette de soda rouge qui éclabousse un ordinateur portable" },
];

const transparents = [
  { src: "/portfolio-echoart/loutre-bebe-lanterne.png", title: "Baby Otter Lantern", alt: "Bébé loutre en cape tenant une lanterne, fond transparent" },
  { src: "/portfolio-echoart/panda-roux-tricot.png", title: "Red Panda Sweater", alt: "Panda roux souriant en chandail tricoté, fond transparent" },
  { src: "/portfolio-echoart/capybara-bebe-yuzu.png", title: "Baby Capybara Yuzu", alt: "Bébé capybara tenant un yuzu, fond transparent" },
  { src: "/portfolio-echoart/hibou-bebe-masque.png", title: "Baby Owl Sleep Mask", alt: "Bébé hibou avec masque de nuit et boucle rouge, fond transparent" },
  { src: "/portfolio-echoart/manchot-bebe-pluie.png", title: "Baby Penguin Raincoat", alt: "Bébé manchot en imperméable vert, fond transparent" },
];

const themes = [
  "Nature et plein air du Québec : forêt boréale, chalet, aurores, orignal, harfang, renard",
  "Hockey sur patinoire extérieure, sans logo",
  "Camping et vanlife",
  "Pêche",
  "Café et microbrasserie",
  "Animaux mignons",
  "Surréaliste lumineux",
];

const damier = {
  backgroundColor: "#ffffff",
  backgroundImage:
    "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)",
  backgroundSize: "24px 24px",
  backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0",
};

export default function PortfolioEchoart() {
  return (
    <div className="space-y-6">
      {/* 1. EN-TETE */}
      <section className="rounded-2xl p-6 sm:p-10 space-y-5 bg-gradient-to-br from-amber-50 via-white to-teal-50 border border-amber-100 shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-wider bg-teal-600 text-white px-2.5 py-1 rounded">
          Portfolio artiste
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-950">
          EchoArt
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-amber-400 via-rose-400 to-teal-500 rounded" />
        <p className="text-xl text-slate-800 max-w-2xl">
          Illustrations lumineuses et designs prêts pour impression DTF et
          UV DTF, par un artiste québécois.
        </p>
        <p className="text-lg text-slate-600 max-w-2xl">
          Des visuels joyeux, saturés et lisibles de loin, pensés pour les
          produits : dos et devant de chandail, hoodie, tasse et gourde.
          Prêts à vendre, sans retouche.
        </p>
      </section>

      {/* 2. MOCKUPS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            En situation
          </h2>
          <p className="text-lg text-slate-600">
            Voici ce que les designs donnent une fois imprimés.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {mockups.map((m) => (
            <article key={m.title} className="space-y-3">
              <img
                src={m.src}
                alt={m.alt}
                width={1400}
                height={1600}
                loading="lazy"
                className="w-full h-auto rounded-2xl border border-slate-100"
              />
              <h3 className="text-xl font-extrabold text-slate-900">{m.title}</h3>
              <p className="text-base text-slate-600">{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. GRANDS VISUELS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Grands visuels verticaux
          </h2>
          <p className="text-lg text-slate-600">
            Pour dos de t-shirt et de hoodie, et pour posters. Pleine
            qualité 4000x5600, 300 DPI.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {grandsVisuels.map((v) => (
            <article key={v.title} className="space-y-3">
              <img
                src={v.src}
                alt={v.alt}
                width={1000}
                height={1400}
                loading="lazy"
                className="w-full h-auto rounded-2xl border border-slate-100"
              />
              <h3 className="text-lg font-extrabold text-slate-900">{v.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* 4. TRANSPARENTS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Designs transparents découpés nets
          </h2>
          <p className="text-lg text-slate-600">
            3500x4200 RGBA, contours nets, montrés ici sur damier pour
            prouver la transparence. Pour devant de chandail en DTF sans
            effet placard plastique, et pour tasses et gourdes en UV DTF.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {transparents.map((v) => (
            <article key={v.title} className="space-y-3">
              <div className="rounded-2xl border border-slate-200 p-4" style={damier}>
                <img
                  src={v.src}
                  alt={v.alt}
                  width={750}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{v.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* 5. THEMES ET SUR MESURE */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 rounded-2xl p-6 sm:p-10 border border-teal-100 shadow-sm space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Thèmes et sur mesure
        </h2>
        <p className="text-lg text-slate-700">
          Au-delà de ces 12 designs, EchoArt peut produire des séries
          complètes sur les thèmes qui vendent au Québec :
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {themes.map((t) => (
            <li
              key={t}
              className="bg-white rounded-xl border border-slate-200 px-4 py-3 text-base font-semibold text-slate-800"
            >
              {t}
            </li>
          ))}
        </ul>
        <p className="text-lg text-slate-700">
          Un thème en tête pour votre catalogue ? On peut le décliner en
          série, dans le même style lumineux et prêt à imprimer.
        </p>
      </section>

      {/* 6. SPECS TECHNIQUES */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 border-l-4 border-l-teal-500 shadow-sm space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Spécifications techniques
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>PNG transparents 300 DPI, contours nets et découpés</li>
          <li>Grands visuels verticaux 4000x5600, 300 DPI</li>
          <li>Designs transparents 3500x4200 RGBA</li>
          <li>Couleurs vibrantes et saturées, lisibles de loin</li>
          <li>Pas de dégradés flous sur les bords</li>
          <li>Formats pensés pour dos, devant, tasse et gourde</li>
          <li>Aucune marque, aucun logo, aucun personnage connu</li>
        </ul>
      </section>

      {/* 7. CONTACT */}
      <section className="bg-slate-950 rounded-2xl p-6 sm:p-10 shadow-sm space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Contact et candidature
        </h2>
        <p className="text-lg text-slate-200">
          Nicholas Gagnon — EchoArt, Longueuil (Québec)
        </p>
        <p className="text-lg text-slate-200">
          Courriel :{" "}
          <a href="mailto:nicogag6@gmail.com" className="font-bold text-amber-300 underline">
            nicogag6@gmail.com
          </a>
        </p>
        <a
          href="https://artpresszone.ca/vous-etes-artiste/"
          className="inline-block bg-amber-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl hover:bg-amber-300"
        >
          Programme artiste partenaire Art Press Zone
        </a>
      </section>
    </div>
  );
}
