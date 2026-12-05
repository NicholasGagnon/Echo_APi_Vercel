/*
  INFO PAGE — Portfolio EchoAi
  Page : /portfolio-echoai
  URL : https://echosai.ca/portfolio-echoai
  Titre : EchoAi – Greeting Card PSD Templates
  Contenu : 5 modèles de cartes de souhaits en PSD (dossier Carte/creative dans la boîte)
  1. Botanical Elegance — "A LITTLE MOMENT OF JOY" (direction01-cmyk.psd)
  2. Swiss Modernist — "A REASON TO CELEBRATE" (direction04-swiss.psd)
  3. Art Deco — "A DAY TO REMEMBER" (direction05-artdeco.psd)
  4. Playful Creative — "HAVE A GREAT DAY!" (direction06-playful.psd)
  5. Vintage Travel — "BON VOYAGE" (direction07-travel.psd)
  Spécifications (courriel Magnific, dossier 01826926) : PSD en calques,
  CMYK, Coated FOGRA27, A5, 300 dpi, calques modifiables nommés en anglais,
  cadre photo vide que l'acheteur remplit avec sa propre photo.
  Images : public/echoai-card-botanical.jpg, echoai-card-swiss.jpg,
  echoai-card-artdeco.jpg, echoai-card-playful.jpg, echoai-card-travel.jpg
  (aperçus JPG 1748x2480 tirés des PSD ; la photo dans le cadre est un
  exemple — le PSD est livré avec le cadre vide, "IMAGE NOT INCLUDED").
  PSD téléchargeables : public/echoai-card-botanical.psd,
  echoai-card-swiss.psd, echoai-card-artdeco.psd, echoai-card-playful.psd,
  echoai-card-travel.psd (~19 Mo chaque) — chaque carte a un bouton
  "Download PSD" qui pointe vers son fichier.
  Texte de présentation : repris du courriel Magnific — ce qu'EchoAi crée,
  ce sont des templates PSD en calques, PAS les PNG découpés de Redbubble.
  Auteure : EchoAi (Nicholas Gagnon, nicogag6). Page en anglais : le public
  visé est celui des programmes de contributeurs (Magnific, Adobe Stock...).
  But : Magnific voit chaque carte et télécharge les PSD, puis on leur
  envoie le lien du site par courriel.
*/
import React from "react";

export const metadata = {
  title: "EchoAi – Greeting Card PSD Templates",
  description:
    "Five print-ready greeting card templates by EchoAi: layered PSD files, A5, 300 dpi, CMYK Coated FOGRA27, with an empty photo frame ready for your own picture.",
  openGraph: {
    title: "EchoAi – Greeting Card PSD Templates",
    description:
      "Five print-ready greeting card templates by EchoAi: layered PSD files, A5, 300 dpi, CMYK Coated FOGRA27, with an empty photo frame ready for your own picture.",
    url: "https://echosai.ca/portfolio-echoai",
    siteName: "EchoAI",
    images: [
      {
        url: "https://echosai.ca/echoai-card-botanical.jpg",
        width: 1748,
        height: 2480,
        alt: "EchoAi greeting card template — Botanical Elegance, A Little Moment of Joy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

const templates = [
  {
    src: "/echoai-card-botanical.jpg",
    psd: "/echoai-card-botanical.psd",
    psdName: "echoai-card-botanical.psd",
    psdSize: "19.4 MB",
    alt: "Botanical Elegance greeting card — A Little Moment of Joy, waterfall photo frame",
    collection: "Botanical Collection",
    title: "Botanical Elegance",
    greeting: "“A Little Moment of Joy”",
    style:
      "Soft sage green and cream, delicate eucalyptus sprigs and gold accents. Calm, elegant, made for nature lovers.",
    inside: "Wishing you a beautiful day. With love, always.",
  },
  {
    src: "/echoai-card-swiss.jpg",
    psd: "/echoai-card-swiss.psd",
    psdName: "echoai-card-swiss.psd",
    psdSize: "18.9 MB",
    alt: "Swiss Modernist greeting card — A Reason to Celebrate, Bauhaus geometric shapes",
    collection: "Edition 04 / 2026",
    title: "Swiss Modernist",
    greeting: "“A Reason to Celebrate”",
    style:
      "Bold Bauhaus geometry — a blue circle, a red square, a yellow triangle on warm cream. Clean, confident, timeless.",
    inside: "Good things deserve to be celebrated. Special moments.",
  },
  {
    src: "/echoai-card-artdeco.jpg",
    psd: "/echoai-card-artdeco.psd",
    psdName: "echoai-card-artdeco.psd",
    psdSize: "18.9 MB",
    alt: "Art Deco greeting card — A Day to Remember, gold sunburst and deep green arch",
    collection: "A Special Occasion",
    title: "Art Deco",
    greeting: "“A Day to Remember”",
    style:
      "Gold sunburst, deep green arch and cream. Classic Deco glamour for the days that deserve to be remembered.",
    inside: "May your celebration be filled with beautiful moments.",
  },
  {
    src: "/echoai-card-playful.jpg",
    psd: "/echoai-card-playful.psd",
    psdName: "echoai-card-playful.psd",
    psdSize: "18.9 MB",
    alt: "Playful Creative greeting card — Have a Great Day, bright coral and teal",
    collection: "Playful Collection",
    title: "Playful Creative",
    greeting: "“Have a Great Day!”",
    style:
      "Bright coral and teal, rounded frame, big joyful type. The card that makes people smile before they even open it.",
    inside: "Make today awesome.",
  },
  {
    src: "/echoai-card-travel.jpg",
    psd: "/echoai-card-travel.psd",
    psdName: "echoai-card-travel.psd",
    psdSize: "18.9 MB",
    alt: "Vintage Travel greeting card — Bon Voyage, mountains, sun and jungle rope bridge",
    collection: "Travel Collection",
    title: "Vintage Travel",
    greeting: "“Bon Voyage”",
    style:
      "Mountains, golden sun and a compass rose. Warm, nostalgic, made for departures and new adventures.",
    inside: "Wishing you safe travels and beautiful discoveries.",
  },
];

export default function PortfolioEchoai() {
  return (
    <div className="space-y-6">
      {/* HERO */}
      <section className="rounded-2xl p-6 sm:p-10 space-y-5 bg-[#1d3a2f] text-white">
        <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-1 rounded">
          Portfolio — EchoAi
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          EchoAi – Greeting Card PSD Templates
        </h1>
        <p className="text-lg text-slate-200 max-w-2xl">
          Five print-ready greeting card templates, five distinct styles, one
          consistent craft: clean layered PSD files, editable text, and an
          empty photo frame ready for the buyer&apos;s own picture.
        </p>
        <p className="text-base text-slate-300 max-w-2xl">
          By EchoAi (Nicholas Gagnon). Built to contributor specifications —
          A5, 300 dpi, CMYK Coated FOGRA27, layers named in English.
        </p>
      </section>

      {/* WHAT ECHOAI CREATES — texte de présentation du courriel Magnific */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          What EchoAi actually creates
        </h2>
        <p className="text-lg text-slate-700">
          You may have seen the Redbubble shop — but that portfolio does not
          show what EchoAi actually creates. These are not cut-out PNGs.
        </p>
        <p className="text-lg text-slate-700">
          What EchoAi creates is layered PSD greeting card templates, made to
          print specifications: CMYK, Coated FOGRA27, A5, 300 dpi, editable
          layers named in English, with an empty image frame the buyer fills
          with their own photo.
        </p>
        <p className="text-lg text-slate-700">
          Each template below is a complete, print-ready PSD file. Open it,
          drop in a photo, edit the greeting, print.
        </p>
      </section>

      {/* THE TEMPLATES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900 px-1">
          The templates
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {templates.map((t) => (
            <article
              key={t.title}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <img
                src={t.src}
                alt={t.alt}
                width={1748}
                height={2480}
                loading="lazy"
                className="w-full h-auto"
              />
              <div className="p-5 sm:p-6 space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {t.collection}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {t.title}
                </h3>
                <p className="text-lg font-semibold text-slate-700">
                  {t.greeting}
                </p>
                <p className="text-base text-slate-600">{t.style}</p>
                <p className="text-base italic text-slate-500">
                  Inside: {t.inside}
                </p>
                <a
                  href={t.psd}
                  download={t.psdName}
                  className="inline-block mt-2 bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-emerald-900"
                >
                  Download PSD · {t.psdSize}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="text-base text-slate-500 px-1">
          Previews show a sample photo in the frame. The PSD ships with the
          frame empty — the buyer fills it with their own photo.
        </p>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          What&apos;s inside each template
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>Layered PSD file, fully editable</li>
          <li>Print size A5, 300 dpi, CMYK — Coated FOGRA27</li>
          <li>Layers named in English, easy to find and edit</li>
          <li>Empty photo frame — drop in any picture</li>
          <li>Editable greeting text and inside message</li>
          <li>Five styles: Botanical, Swiss Modernist, Art Deco, Playful, Vintage Travel</li>
        </ul>
      </section>

      {/* FOOTER NOTE */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <p className="text-lg text-slate-700">
          Portfolio by EchoAi — Nicholas Gagnon. These five templates were
          created for contributor programmes and print-on-demand shops.
        </p>
      </section>
    </div>
  );
}
