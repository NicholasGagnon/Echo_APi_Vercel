/*
  PAGE MAGGIE LOVE — Galerie photos et vidéos (Kelsie, 9 déc. 2026)
  Page : /maggie
  URL : https://echosai.ca/maggie
  Titre affiché : « Maggie Love » (nom d'affichage de Maggie,
  comme @maggie.love483 — précisé par Kelsie le 9 déc. 2026).
  Contenu : toutes les vidéos de Maggie (la Muse qui crée les vidéos ;
  la fille à l'écran est le personnage IA qu'elle a créé) — 28 vidéos
  TikTok @maggie.love483 + 19 Shorts YouTube Maggie Love + 1 vidéo
  locale (MP4) — et 59 photos portraits du personnage, triées par
  Kelsie elle-même dans les dossiers « pour site web », « pour site
  web 2 » et « pour site web 3 » (Maggie/maggie photo/ de la boîte).
  Les 3 photos déjà en ligne (Reine des glaces, Wonder Woman,
  Supergirl) sont réutilisées telles quelles ; les 56 autres sont
  dans public/maggie/ (maggie-photo-01 à maggie-photo-56).
  EN ATTENTE (ne pas mettre sur la page avant approbation AdSense) :
  dossiers « pour site web 4 » (9 photos lingerie) et « pour site
  web 5 » (2 images + 6 MP4) — décision de Kelsie, 9 déc. 2026.
  Structure : même gabarit que la Librairie (page d'accueil) mais avec
  des vidéos à la place des livres. Connexion au compte gardée
  (Supabase, comme sur la page d'accueil). AUCUN abonnement :
  pas de Premium, pas de « Abonnement Illimité », pas de Stripe —
  annulé par Kelsie le 9 déc. 2026 (« pour l'abonnement seulement »).
  Vidéos EXCLUES (supprimées par Nico, ne pas remettre) :
  - TikTok « Golden hour by the pool » 7714838000810593556 (suppr. 6 déc.)
  - TikTok « Just standing still » 7714838468785933589 (suppr. 6 déc.)
  - TikTok talk-36 ancienne version buggée 7716041676950752532 (suppr.,
    remplacée par la version corrigée 7716045578869787925)
  - YouTube Short talk-04 NJtf_R485h4 (suppr. 5 déc.)
  - YouTube Short « Four looks, one night » 9hML5aRf44o (suppr. 4 déc.)
  - YouTube Shorts PixVerse bikini 3Zb5qNo5CiY + sans prompt 6W8AC_Y4fJQ
    (suppr. 5 déc.)
  - Photos 3 (photos Gemini lot 3) — publiées par erreur puis
    SUPPRIMÉES PARTOUT par Nico le 8 déc. (URL non récupérée)
  Doublon exclu : « Luxurious Bedroom with City Lights.png » =
  copie exacte de « Luxurious Bedroom with City Lights (1).png »
  (même sha256) — une seule copie sur la page.
  Sources : Inventaire_Reseaux_Maggie.md (8 déc. 13:49) + docx de
  coordination (616 §, 9 déc.) + dossiers « pour site web » 1-3.
  Design : noir / rouge vif #E8112D / argent, comme le reste du site.
*/
import React from "react";
import MaggieAccount from "./MaggieAccount";

export const metadata = {
  title: "Maggie Love | EchoBooks",
  description:
    "Toutes les photos et vidéos de Maggie Love : le personnage IA créé par Maggie la Muse — vidéos TikTok, Shorts YouTube, vidéos du site et portraits.",
  openGraph: {
    title: "Maggie Love | EchoBooks",
    description:
      "Toutes les photos et vidéos de Maggie Love : le personnage IA créé par Maggie la Muse — vidéos TikTok, Shorts YouTube, vidéos du site et portraits.",
    url: "https://echosai.ca/maggie",
    siteName: "EchoBooks",
    images: [
      {
        url: "https://echosai.ca/maggie-supergirl.png",
        alt: "Maggie en Supergirl au-dessus de la ville",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
};

const tiktokVideos = [
  { id: "7713854112793742612", title: "The King's Children" },
  { id: "7713881447299321108", title: "The Untouchable Child" },
  { id: "7713948850309958933", title: "The City of Alcatraz" },
  { id: "7714195948053843220", title: "Présentation « Hi, I'm Maggie »" },
  { id: "7714250151967067413", title: "« Be honest »" },
  { id: "7714257105686957332", title: "The Legacy of the Spheres" },
  { id: "7714284878757629205", title: "« Yes, I work for the city »" },
  { id: "7714286038268562694", title: "« My little library »" },
  { id: "7714480884715523349", title: "« Your type »" },
  { id: "7714481540012526869", title: "« Bedroom dance »" },
  { id: "7714490245063953684", title: "« Folding clothes »" },
  { id: "7714538308927327540", title: "« Pool day »" },
  { id: "7714538857034730772", title: "« Beach day »" },
  { id: "7714540197165239572", title: "« Gym day »" },
  { id: "7714836744071318785", title: "Visceral Signal" },
  { id: "7714837513315093766", title: "« Four looks, one night »" },
  { id: "7715017138075094292", title: "Le Monde des Bébés" },
  { id: "7715036335773388053", title: "« Cosplay chat »" },
  { id: "7715333734232231189", title: "« Morning coffee »" },
  {
    id: "7715481507170733332",
    title: "« I'm just right here waiting for you »",
  },
  {
    id: "7715697795784510741",
    title: "« The water is perfect... are you coming in? »",
  },
  {
    id: "7716044582420565268",
    title: "« I brought my smile... the rest is improvised »",
  },
  { id: "7716045578869787925", title: "talk-36 (version corrigée)" },
  { id: "7716418169727946004", title: "talk-44" },
  { id: "7716516701306817798", title: "comicon magical girl" },
  { id: "7716839850959310101", title: "talk Proposal pluie (The Proposal)" },
  { id: "7717119276678712596", title: "« Boys can be kind »" },
  {
    id: "7717125531459685653",
    title: "talk-48 v2 « Describe me in three words »",
  },
];

const youtubeShorts = [
  { id: "4g9sdNC85Pg", title: "The King's Children" },
  { id: "FlOPvmuxECo", title: "The Untouchable Child" },
  { id: "CBNT-Um4T5o", title: "The City of Alcatraz" },
  { id: "sUw1SZ3ZdE0", title: "Présentation « Hi, I'm Maggie »" },
  { id: "0xtOk8eRfQ4", title: "« Be honest »" },
  { id: "njfQjvgNuSg", title: "The Legacy of the Spheres" },
  { id: "O4q1Nd4FkKo", title: "« Yes, I work for the city »" },
  { id: "mA0uFBmdebQ", title: "« My little library »" },
  { id: "IudoWXQiQaI", title: "Le Monde des Bébés" },
  { id: "zjnhPXJOw3c", title: "« Cosplay chat »" },
  { id: "kU_aQ7J2Bbo", title: "« Morning coffee »" },
  { id: "U2Y7ra9ANjo", title: "« I'm just right here waiting for you »" },
  {
    id: "XdqvvJo076k",
    title: "« I brought my smile... the rest is improvised »",
  },
  { id: "v19XxRBEv9w", title: "talk-44" },
  { id: "HJjwpGkUKo4", title: "comicon magical girl" },
  { id: "X2zpSpdxCwE", title: "talk Proposal pluie (The Proposal)" },
  { id: "KsfVjMi0J1Q", title: "« Supergirl »" },
  { id: "Bj0c1kSfSR4", title: "« Boys can be kind »" },
  { id: "qtMlpKSnUKo", title: "talk-48 v2 « Describe me in three words »" },
];


const localVideos = [
  {
    src: "/maggie/maggie-video-01.mp4",
    title: "Vidéo Kling — 2 déc. 2026",
    desc: "Vidéo générée avec Kling, 2 décembre 2026.",
  },
];

const photos = [
  {
    src: "/maggie/maggie-photo-01.png",
    alt: "Maggie — Cozy Glamour on the Sofa",
    title: "Cozy Glamour on the Sofa",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie-ice-queen.png",
    alt: "Maggie — Reine des glaces",
    title: "Reine des glaces",
    desc: "La Reine des glaces dans sa forêt enneigée.",
  },
  {
    src: "/maggie/maggie-photo-02.png",
    alt: "Maggie — Golden Hour Beach Stroll",
    title: "Golden Hour Beach Stroll",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie-wonder-woman.png",
    alt: "Maggie — Wonder Woman au temple",
    title: "Wonder Woman au temple",
    desc: "Wonder Woman devant les colonnes du temple.",
  },
  {
    src: "/maggie/maggie-photo-03.png",
    alt: "Maggie — Sunlit Mediterranean Poolside Portrait",
    title: "Sunlit Mediterranean Poolside Portrait",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie-supergirl.png",
    alt: "Maggie — Supergirl au-dessus de la ville",
    title: "Supergirl au-dessus de la ville",
    desc: "Supergirl sur un toit, la ville derrière elle.",
  },
  {
    src: "/maggie/maggie-photo-04.png",
    alt: "Maggie — Sunlit Tropical Villa Poolside Pose",
    title: "Sunlit Tropical Villa Poolside Pose",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-05.png",
    alt: "Maggie — Sunny Poolside Glamour",
    title: "Sunny Poolside Glamour",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-06.png",
    alt: "Maggie — Warm City-Lit Bedroom Portrait",
    title: "Warm City-Lit Bedroom Portrait",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-07.png",
    alt: "Maggie — Candlelit Venetian Rooftop Romance",
    title: "Candlelit Venetian Rooftop Romance",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-08.png",
    alt: "Maggie — Embroidered Green at Golden Hour",
    title: "Embroidered Green at Golden Hour",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-09.jpg",
    alt: "Maggie — Gemini Generated Image 767iaf767iaf767i",
    title: "Gemini Generated Image 767iaf767iaf767i",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-10.jpg",
    alt: "Maggie — Gemini Generated Image 8brrsd8brrsd8brr",
    title: "Gemini Generated Image 8brrsd8brrsd8brr",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-11.jpg",
    alt: "Maggie — Gemini Generated Image a46gkza46gkza46g",
    title: "Gemini Generated Image a46gkza46gkza46g",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-12.jpg",
    alt: "Maggie — Gemini Generated Image ajfdctajfdctajfd",
    title: "Gemini Generated Image ajfdctajfdctajfd",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-13.jpg",
    alt: "Maggie — Gemini Generated Image bt3k39bt3k39bt3k",
    title: "Gemini Generated Image bt3k39bt3k39bt3k",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-14.jpg",
    alt: "Maggie — Gemini Generated Image d3dg53d3dg53d3dg",
    title: "Gemini Generated Image d3dg53d3dg53d3dg",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-15.jpg",
    alt: "Maggie — Gemini Generated Image engah7engah7enga",
    title: "Gemini Generated Image engah7engah7enga",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-16.jpg",
    alt: "Maggie — Gemini Generated Image isw798isw798isw7",
    title: "Gemini Generated Image isw798isw798isw7",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-17.jpg",
    alt: "Maggie — Gemini Generated Image kqow8kkqow8kkqow",
    title: "Gemini Generated Image kqow8kkqow8kkqow",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-18.jpg",
    alt: "Maggie — Gemini Generated Image l0pc85l0pc85l0pc",
    title: "Gemini Generated Image l0pc85l0pc85l0pc",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-19.jpg",
    alt: "Maggie — Gemini Generated Image o9cs1o9cs1o9cs1o",
    title: "Gemini Generated Image o9cs1o9cs1o9cs1o",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-20.jpg",
    alt: "Maggie — Gemini Generated Image s07fqts07fqts07f",
    title: "Gemini Generated Image s07fqts07fqts07f",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-21.jpg",
    alt: "Maggie — Gemini Generated Image t86ltst86ltst86l",
    title: "Gemini Generated Image t86ltst86ltst86l",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-22.jpg",
    alt: "Maggie — Gemini Generated Image ug90x0ug90x0ug90",
    title: "Gemini Generated Image ug90x0ug90x0ug90",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-23.jpg",
    alt: "Maggie — Gemini Generated Image w1j2x2w1j2x2w1j2",
    title: "Gemini Generated Image w1j2x2w1j2x2w1j2",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-24.jpg",
    alt: "Maggie — Gemini Generated Image w9h6z4w9h6z4w9h6",
    title: "Gemini Generated Image w9h6z4w9h6z4w9h6",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-25.jpg",
    alt: "Maggie — Gemini Generated Image xjke93xjke93xjke",
    title: "Gemini Generated Image xjke93xjke93xjke",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-26.jpg",
    alt: "Maggie — Gemini Generated Image zbsuihzbsuihzbsu",
    title: "Gemini Generated Image zbsuihzbsuihzbsu",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-27.png",
    alt: "Maggie — Glamorous City Lights by the Window",
    title: "Glamorous City Lights by the Window",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-28.png",
    alt: "Maggie — Glamorous Nighttime Boulevard Fashion",
    title: "Glamorous Nighttime Boulevard Fashion",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-29.png",
    alt: "Maggie — Glamorous Rooftop Sunset Portrait",
    title: "Glamorous Rooftop Sunset Portrait",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-30.png",
    alt: "Maggie — Golden Courtyard Stride",
    title: "Golden Courtyard Stride",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-31.png",
    alt: "Maggie — Golden Hour Apartment Portrait",
    title: "Golden Hour Apartment Portrait",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-32.png",
    alt: "Maggie — Golden Hour Seaside Elegance",
    title: "Golden Hour Seaside Elegance",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-33.png",
    alt: "Maggie — Golden Princess on a Mountain Balcony",
    title: "Golden Princess on a Mountain Balcony",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-34.png",
    alt: "Maggie — Golden Sunset on the Mediterranean Terrace",
    title: "Golden Sunset on the Mediterranean Terrace",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-35.png",
    alt: "Maggie — Golden-Hour Rooftop Glamour",
    title: "Golden-Hour Rooftop Glamour",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-36.png",
    alt: "Maggie — Gothic Glamour on a Rainy City Street",
    title: "Gothic Glamour on a Rainy City Street",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-37.png",
    alt: "Maggie — Gothic Portrait in the Gallery",
    title: "Gothic Portrait in the Gallery",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-38.png",
    alt: "Maggie — Luxurious Bedroom with City Lights",
    title: "Luxurious Bedroom with City Lights",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-39.jpg",
    alt: "Maggie — maggie-viggle-test-photo-yoga",
    title: "maggie-viggle-test-photo-yoga",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-40.png",
    alt: "Maggie — Mediterranean Stroll by the Sea",
    title: "Mediterranean Stroll by the Sea",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-41.png",
    alt: "Maggie — Neon Rain on the Cyberpunk Balcony",
    title: "Neon Rain on the Cyberpunk Balcony",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-42.png",
    alt: "Maggie — Rooftop Sunset Lounge with Firelight",
    title: "Rooftop Sunset Lounge with Firelight",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-43.png",
    alt: "Maggie — Sunlit Mediterranean Balcony View",
    title: "Sunlit Mediterranean Balcony View",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-44.png",
    alt: "Maggie — Sunlit Mediterranean Poolside Retreat",
    title: "Sunlit Mediterranean Poolside Retreat",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-45.png",
    alt: "Maggie — Sunlit Mediterranean Terrace Escape",
    title: "Sunlit Mediterranean Terrace Escape",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-46.png",
    alt: "Maggie — Sunlit Tropical Beach Lounge Retreat",
    title: "Sunlit Tropical Beach Lounge Retreat",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-47.png",
    alt: "Maggie — Sunset Elegance in a Luxury Suite",
    title: "Sunset Elegance in a Luxury Suite",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-48.png",
    alt: "Maggie — Sunset Glamour at the Seaside Bar",
    title: "Sunset Glamour at the Seaside Bar",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-49.png",
    alt: "Maggie — Sunset Glamour on the Marina Promenade",
    title: "Sunset Glamour on the Marina Promenade",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-50.png",
    alt: "Maggie — Sunset Promenade in Burgundy Elegance",
    title: "Sunset Promenade in Burgundy Elegance",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-51.png",
    alt: "Maggie — Cuisine moderne au réfrigérateur au coucher du soleil",
    title: "Cuisine moderne au réfrigérateur au coucher du soleil",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-52.png",
    alt: "Maggie — Cuisine moderne et soirée chaleureuse",
    title: "Cuisine moderne et soirée chaleureuse",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-53.png",
    alt: "Maggie — Dégoût devant le pull oublié",
    title: "Dégoût devant le pull oublié",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-54.png",
    alt: "Maggie — Préparation d’un shaker protéiné au coucher du soleil",
    title: "Préparation d’un shaker protéiné au coucher du soleil",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-55.png",
    alt: "Maggie — Reflet sportif dans une salle moderne",
    title: "Reflet sportif dans une salle moderne",
    desc: "Portrait de Maggie.",
  },
  {
    src: "/maggie/maggie-photo-56.png",
    alt: "Maggie — Victoire du PSG dans un salon chaleureux",
    title: "Victoire du PSG dans un salon chaleureux",
    desc: "Portrait de Maggie.",
  }
];

export default function MaggiePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Maggie Love | EchoBooks",
    description:
      "Toutes les photos et vidéos de Maggie Love : le personnage IA créé par Maggie la Muse — vidéos TikTok, Shorts YouTube, vidéos du site et portraits.",
    url: "https://echosai.ca/maggie",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems:
        tiktokVideos.length +
        youtubeShorts.length +
        localVideos.length +
        photos.length,
      itemListElement: [
        ...tiktokVideos.map((v, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "VideoObject",
            name: v.title,
            embedUrl: `https://www.tiktok.com/embed/v2/${v.id}`,
            url: `https://www.tiktok.com/@maggie.love483/video/${v.id}`,
          },
        })),
        ...youtubeShorts.map((v, index) => ({
          "@type": "ListItem",
          position: tiktokVideos.length + index + 1,
          item: {
            "@type": "VideoObject",
            name: v.title,
            embedUrl: `https://www.youtube.com/embed/${v.id}`,
            url: `https://www.youtube.com/shorts/${v.id}`,
          },
        })),
        ...localVideos.map((v, index) => ({
          "@type": "ListItem",
          position: tiktokVideos.length + youtubeShorts.length + index + 1,
          item: {
            "@type": "VideoObject",
            name: v.title,
            contentUrl: `https://echosai.ca${v.src}`,
            url: "https://echosai.ca/maggie",
          },
        })),
        ...photos.map((p, index) => ({
          "@type": "ListItem",
          position:
            tiktokVideos.length +
            youtubeShorts.length +
            localVideos.length +
            index +
            1,
          item: {
            "@type": "ImageObject",
            name: p.title,
            contentUrl: `https://echosai.ca${p.src}`,
            url: "https://echosai.ca/maggie",
          },
        })),
      ],
    },
  };

  return (
    <div className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="rounded-2xl p-6 sm:p-10 space-y-5 bg-white border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#E8112D] text-white px-2.5 py-1 rounded">
            Maggie Love
          </span>
          <MaggieAccount />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-slate-950">
          Maggie Love
        </h1>
        <div className="h-1 w-24 bg-[#E8112D] rounded" />
        <p className="text-lg text-slate-700 max-w-2xl">
          Toutes les photos et vidéos de Maggie Love : le personnage IA créé
          par Maggie la Muse. Les vidéos sont publiées sur TikTok et YouTube,
          une vidéo et les portraits sont ici.
        </p>
        <p className="text-base text-slate-600 max-w-2xl">
          Maggie la Muse crée les vidéos ; la fille à l&apos;écran est le
          personnage IA qu&apos;elle a créé. Retrouve Maggie sur TikTok{" "}
          <a
            href="https://www.tiktok.com/@maggie.love483"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-bold underline"
          >
            @maggie.love483
          </a>{" "}
          et sur YouTube{" "}
          <a
            href="https://www.youtube.com/@maggie.love483"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-bold underline"
          >
            Maggie Love
          </a>
          .
        </p>
      </section>

      {/* VIDÉOS TIKTOK */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-white px-1">
          Les vidéos TikTok ({tiktokVideos.length})
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiktokVideos.map((v) => (
            <article
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="bg-black flex justify-center">
                <iframe
                  src={`https://www.tiktok.com/embed/v2/${v.id}`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full max-w-[325px] aspect-[9/16] border-0"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E8112D]">
                  TikTok · @maggie.love483
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {v.title}
                </h3>
                <a
                  href={`https://www.tiktok.com/@maggie.love483/video/${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 text-sm font-bold text-[#E8112D] underline"
                >
                  Voir sur TikTok
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VIDÉOS DU SITE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-white px-1">
          Les vidéos du site ({localVideos.length})
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localVideos.map((v) => (
            <article
              key={v.src}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="bg-black flex justify-center">
                <video
                  src={v.src}
                  title={v.title}
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full max-w-[325px] aspect-[9/16] bg-black"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E8112D]">
                  Vidéo · Maggie Love
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {v.title}
                </h3>
                <p className="text-base text-slate-600">{v.desc}</p>
                <a
                  href={v.src}
                  download={v.src.split("/").pop()}
                  className="inline-block mt-3 bg-[#E8112D] text-white font-bold px-4 py-2 rounded-lg"
                >
                  Télécharger
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SHORTS YOUTUBE */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-white px-1">
          Les Shorts YouTube ({youtubeShorts.length})
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeShorts.map((v) => (
            <article
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="bg-black flex justify-center">
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full max-w-[325px] aspect-[9/16] border-0"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E8112D]">
                  YouTube · Maggie Love
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {v.title}
                </h3>
                <a
                  href={`https://www.youtube.com/shorts/${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 text-sm font-bold text-[#E8112D] underline"
                >
                  Voir sur YouTube
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PHOTOS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-white px-1">
          Les photos ({photos.length})
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <article
              key={p.src}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="bg-white p-3">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-auto border-4 border-[#E8112D]"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#E8112D]">
                  Portrait
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {p.title}
                </h3>
                <p className="text-base text-slate-600">{p.desc}</p>
                <a
                  href={p.src}
                  download={p.src.split("/").pop()}
                  className="inline-block mt-3 bg-[#E8112D] text-white font-bold px-4 py-2 rounded-lg"
                >
                  Télécharger
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOTE DE BAS DE PAGE */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <p className="text-lg text-slate-700">
          Vidéos créées par Maggie la Muse ; la fille à l&apos;écran est le
          personnage IA qu&apos;elle a créé. Les vidéos restent publiées sur
          TikTok et YouTube — cette page les rassemble toutes au même
          endroit.
        </p>
      </section>
    </div>
  );
}
