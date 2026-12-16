/*
  INFO PAGE — Portfolio EchoArt pour Art Press Zone (brief V2, 16 dec. 2026)
  Page : /portfolio-echoart
  URL : https://echosai.ca/portfolio-echoart
  But : lien portfolio a coller dans le formulaire artiste partenaire
  d'Art Press Zone (https://artpresszone.ca/vous-etes-artiste/).
  Produits finis prets a offrir : 5 modeles a souhaits en francais en
  premier, mockups, designs transparents decoupes nets 3500x4200,
  themes et sur mesure, grands visuels verticaux 4000x5600 en arriere,
  specs (4500x5400 PNG 300 DPI livrables), contact.
  Images web optimisees dans public/portfolio-echoart/ ; les originaux
  pleine qualite restent dans la boite (Carte/portefolio artpresszone),
  jamais servis tels quels. Page entierement en francais.
  Design lumineux et joyeux, pas le noir/rouge EMPIRE BUSINESS.
*/
import React from "react";

export const metadata = {
  title: "EchoArt — Modèles prêts à offrir, designs prêts à imprimer",
  description:
    "EchoArt, artiste québécois : modèles prêts à offrir avec souhaits en français, designs prêts pour impression DTF et UV DTF. Fichiers livrables 4500x5400 PNG 300 DPI, transparents découpés nets 3500x4200, grands visuels 4000x5600.",
  openGraph: {
    title: "EchoArt — Modèles prêts à offrir, designs prêts à imprimer",
    description:
      "Souhaits en français et designs prêts pour impression DTF et UV DTF, par Nicholas Gagnon (EchoArt), artiste québécois.",
    url: "https://echosai.ca/portfolio-echoart",
    siteName: "EchoBooks",
    images: [
      {
        url: "https://echosai.ca/portfolio-echoart/mockup-tasse.jpg",
        width: 1400,
        height: 1600,
        alt: "Design EchoArt « Jase-moi après mon café » imprimé sur une tasse",
      },
    ],
    locale: "fr_CA",
    type: "website",
  },
};

const souhaits = [
  {
    src: "/portfolio-echoart/jase-moi-apres-mon-cafe.jpg",
    title: "Jase-moi après mon café",
    alt: "Raton laveur fatigué tenant une tasse de café, texte « Jase-moi après mon café »",
    width: 1000,
    height: 1200,
  },
  {
    src: "/portfolio-echoart/frette-mais-heureux.jpg",
    title: "Frette, mais heureux!",
    alt: "Castor souriant en tuque à carreaux avec une pelle à neige, texte « Frette, mais heureux! »",
    width: 1000,
    height: 1167,
  },
  {
    src: "/portfolio-echoart/a-la-retraite-pis-ben-content.jpg",
    title: "À la retraite, pis ben content!",
    alt: "Chaise Adirondack au bord d'un lac avec canne à pêche, texte « À la retraite, pis ben content! »",
    width: 1000,
    height: 1056,
  },
  {
    src: "/portfolio-echoart/au-chalet-jai-la-paix.jpg",
    title: "Au chalet, j'ai la paix",
    alt: "Chalet en bois rond avec feu de camp et fleur de lys, texte « Au chalet, j'ai la paix »",
    width: 1000,
    height: 1130,
  },
  {
    src: "/portfolio-echoart/pas-presse-jsuis-en-camping.jpg",
    title: "Pas pressé, j'suis en camping",
    alt: "Orignal détendu en chaise de camping grillant une guimauve, texte « Pas pressé, j'suis en camping »",
    width: 1000,
    height: 1094,
  },
];

const mockups = [
  {
    src: "/portfolio-echoart/mockup-tasse.jpg",
    alt: "Design « Jase-moi après mon café » imprimé sur une tasse en UV DTF",
    title: "Tasse UV DTF",
    text: "Le souhait café, prêt à offrir, imprimé net sur objet rigide.",
  },
  {
    src: "/portfolio-echoart/mockup-tshirt-noir.jpg",
    alt: "Design « Frette, mais heureux! » imprimé sur un t-shirt noir",
    title: "T-shirt noir",
    text: "Couleurs saturées et contours nets qui ressortent sur fond foncé, sans effet placard.",
  },
  {
    src: "/portfolio-echoart/mockup-hoodie-gris.jpg",
    alt: "Design « Au chalet, j'ai la paix » imprimé sur un hoodie gris",
    title: "Hoodie gris",
    text: "Design découpé net, prêt à imprimer en DTF sans retouche.",
  },
  {
    src: "/portfolio-echoart/mockup-tote-bag.jpg",
    alt: "Design « Pas pressé, j'suis en camping » imprimé sur un sac fourre-tout",
    title: "Sac fourre-tout",
    text: "Un produit fini prêt à offrir, pensé pour la clientèle d'ici.",
  },
];

const transparents = [
  { src: "/portfolio-echoart/loutre-bebe-lanterne.png", title: "Bébé loutre à la lanterne", alt: "Bébé loutre en cape tenant une lanterne, fond transparent" },
  { src: "/portfolio-echoart/panda-roux-tricot.png", title: "Panda roux en tricot", alt: "Panda roux souriant en chandail tricoté, fond transparent" },
  { src: "/portfolio-echoart/capybara-bebe-yuzu.png", title: "Bébé capybara au yuzu", alt: "Bébé capybara tenant un yuzu, fond transparent" },
  { src: "/portfolio-echoart/hibou-bebe-masque.png", title: "Bébé hibou au masque de nuit", alt: "Bébé hibou avec masque de nuit et boucle rouge, fond transparent" },
  { src: "/portfolio-echoart/manchot-bebe-pluie.png", title: "Bébé manchot sous la pluie", alt: "Bébé manchot en imperméable vert, fond transparent" },
];

const themes = [
  "Séries par occasion : Noël, Saint-Jean, temps des sucres",
  "Profs, retraite, café du matin",
  "Camping, chalet, pêche et plein air du Québec",
  "Nature sauvage : forêt boréale, aurores, orignal, harfang, renard",
  "Hockey sur patinoire extérieure, sans logo",
  "Animaux mignons et souhaits en français",
  "Surréaliste lumineux, architectures insolites",
];

const grandsVisuels = [
  { src: "/portfolio-echoart/lavande-origami.jpg", title: "Lavande origami", alt: "Grue origami violette qui s'envole d'un verre de lavande" },
  { src: "/portfolio-echoart/hibou-branches.jpg", title: "Hibou dans les branches", alt: "Visage de hibou formé par des branches au coucher du soleil" },
  { src: "/portfolio-echoart/bille-marais-rose.jpg", title: "Bille du marais rose", alt: "Bille de verre sur un marais rose avec un petit pont" },
  { src: "/portfolio-echoart/creme-menthe-arctique.jpg", title: "Crème menthe arctique", alt: "Vague de crème menthe arctique sur un océan turquoise" },
  { src: "/portfolio-echoart/sel-rose-dauphin.jpg", title: "Dauphin au sel rose", alt: "Dauphin qui plonge dans une vague de sel rose" },
  { src: "/portfolio-echoart/mandarine-port.jpg", title: "Port dans une mandarine", alt: "Petit port lumineux à l'intérieur d'une mandarine" },
  { src: "/portfolio-echoart/canne-soda-laptop.jpg", title: "Soda sur portable", alt: "Canette de soda rouge qui éclabousse un ordinateur portable" },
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
      {/* 1. PRESENTATION */}
      <section className="rounded-2xl p-6 sm:p-10 space-y-5 bg-gradient-to-br from-amber-50 via-white to-teal-50 border border-amber-100 shadow-sm">
        <span className="inline-block text-xs font-bold uppercase tracking-wider bg-teal-600 text-white px-2.5 py-1 rounded">
          Portfolio artiste
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-950">
          EchoArt
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-amber-400 via-rose-400 to-teal-500 rounded" />
        <p className="text-xl text-slate-800 max-w-2xl">
          Modèles prêts à offrir et designs prêts à imprimer, par un
          artiste québécois. Prêts à vendre, sans retouche.
        </p>
        <p className="text-lg text-slate-700 max-w-3xl">
          Je crée des illustrations haute définition aux univers immersifs
          et détaillés, mêlant nature sauvage, ambiances nocturnes,
          architectures insolites et scènes épiques. Chaque visuel est
          conçu et préparé en très haute résolution (300 DPI) avec des
          contrastes marqués et des contours nets, spécialement optimisés
          pour offrir un rendu éclatant en impression DTF sur textile et
          en UV DTF sur objets du quotidien.
        </p>
      </section>

      {/* 2. MODELES PRETS A OFFRIR — SOUHAITS EN FRANCAIS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Modèles prêts à offrir — souhaits en français
          </h2>
          <p className="text-lg text-slate-600">
            Des produits finis pensés pour être offerts : café, hiver,
            retraite, chalet et camping, avec l'humour d'ici. Textes en
            français, lisibles de loin, prêts pour t-shirt, hoodie, tasse
            et sac.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {souhaits.map((v) => (
            <article key={v.title} className="space-y-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-3">
                <img
                  src={v.src}
                  alt={v.alt}
                  width={v.width}
                  height={v.height}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{v.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* 3. MOCKUPS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            En situation
          </h2>
          <p className="text-lg text-slate-600">
            Voici ce que les designs donnent une fois imprimés sur les
            produits.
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

      {/* 4. TRANSPARENTS DECOUPES NETS */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Designs transparents découpés nets
          </h2>
          <p className="text-lg text-slate-600">
            3500x4200 RGBA, contours nets, montrés ici sur damier pour
            prouver la transparence et le détourage. Pour devant de
            chandail en DTF sans effet placard plastique, et pour tasses
            et gourdes en UV DTF.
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
          EchoArt peut alimenter le catalogue en séries complètes, par
          occasion et par thème, dans le même style lumineux et prêt à
          imprimer :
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
          série de modèles prêts à offrir.
        </p>
      </section>

      {/* 6. GRANDS VISUELS VERTICAUX */}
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

      {/* 7. SPECS TECHNIQUES */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 border-l-4 border-l-teal-500 shadow-sm space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Spécifications techniques
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>Fichiers livrables 4500x5400 PNG, 300 DPI</li>
          <li>Designs transparents découpés nets 3500x4200 RGBA, 300 DPI</li>
          <li>Grands visuels verticaux 4000x5600, 300 DPI</li>
          <li>Contours nets, aucun effet placard, pas de dégradés flous sur les bords</li>
          <li>Couleurs vibrantes et saturées, lisibles de loin</li>
          <li>Formats pensés pour dos, devant, tasse, gourde et sac</li>
          <li>Produits finis seulement, aucune marque, aucun logo, aucun personnage connu</li>
        </ul>
      </section>

      {/* 8. CONTACT */}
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
