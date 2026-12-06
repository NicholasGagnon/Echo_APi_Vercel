/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/abonnements-payes-dans-le-vide
  URL : https://echosai.ca/EMPIREBUSINESS/abonnements-payes-dans-le-vide
  Titre : Tu payes dans le vide pour des abonnements que tu n’utilises plus
  Image de fond : spotted-entreprise-fond.png
  Image de fond (dossier) : public/spotted-entreprise-fond.png
  Image de fond (chemin sur le site) : /spotted-entreprise-fond.png
  Logo de la page : spotted-entreprise-loupe.png (public/)
*/
import React from "react";
import Link from "next/link";
import AdSlot from "../../components/AdSlot";

export const metadata = {
  title:
    "Tu payes dans le vide pour des abonnements que tu n’utilises plus | EMPIRE BUSINESS",
  description:
    "23 logiciels, 4 100 $ par mois, presque 50 000 $ par année — pour une entreprise de 12 personnes. La vraie solution, selon Reddit : consolider, pas compter des reçus.",
  openGraph: {
    title: "Tu payes dans le vide pour des abonnements que tu n’utilises plus",
    description:
      "23 logiciels, 4 100 $ par mois, presque 50 000 $ par année. La vraie solution, selon Reddit : consolider, pas compter des reçus.",
    url: "https://echosai.ca/EMPIREBUSINESS/abonnements-payes-dans-le-vide",
    siteName: "EMPIRE BUSINESS",
    images: [
      {
        url: "https://echosai.ca/spotted-entreprise-fond.png",
        width: 2048,
        height: 1152,
        alt: "EMPIRE BUSINESS — la ville rouge et noire",
      },
    ],
    locale: "fr_CA",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu payes dans le vide pour des abonnements que tu n’utilises plus",
    description: "23 logiciels, 4 100 $ par mois, presque 50 000 $ par année. La vraie solution, selon Reddit : consolider, pas compter des reçus.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function AbonnementsPayesDansLeVide() {
  return (
    <div className="space-y-6">
      {/* HERO — TITRE SUR LE FOND SPOTTED ENTREPRISE */}
      <section
        className="rounded-2xl p-6 sm:p-10 space-y-5 bg-cover bg-center"
        style={{
          backgroundImage: "url(/spotted-entreprise-fond.png)",
        }}
      >
        <div className="bg-black/40 rounded-xl p-4 sm:p-6 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#E8112D] text-white px-2.5 py-1 rounded">
            1. Abonnements
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Tu payes dans le vide pour des abonnements que tu n’utilises plus
          </h1>
          <p className="text-lg text-zinc-200">
            Voici comment faire le ménage, une fois pour toutes.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Une petite entreprise de 12 personnes a compté ses abonnements : 23
          logiciels, 4 100 $ par mois. Presque 50 000 $ par année. Il y a 5
          ans, elle payait 1 200 $ par mois pour la même chose. Personne ne
          s’en était rendu compte.
        </p>
        <p className="text-lg text-zinc-300">
          L’histoire vient d’un fil Reddit (r/Entrepreneur, 27 mars 2026) :{" "}
          <a
            href="https://www.reddit.com/r/Entrepreneur/comments/1s5i577/the_saas_model_is_quietly_falling_apart_for_small/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            636 votes, 547 commentaires
          </a>
          . Des centaines d’entreprises racontent la même chose.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>Les prix montent de 15 à 20 % par année.</li>
          <li>
            Des fonctions qu’on avait sont déplacées vers les plans plus
            chers.
          </li>
          <li>
            Il faut payer Zapier, un abonnement de plus, juste pour coller les
            outils ensemble.
          </li>
          <li>
            Au début, les prix étaient subventionnés par le capital-risque :
            ils devaient monter d’au moins 300 % — c’est un ex-employé SaaS
            qui le dit, dans un commentaire à 38 votes.
          </li>
          <li>
            Les outils s’ajoutent un par un, et personne ne voit le total.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE LE MÉNAGE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire le ménage
        </h2>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Fais l’inventaire de tes outils : ce que chacun fait, et qui
            l’utilise vraiment.
          </li>
          <li>
            Coupe ce qui ne sert à rien. Une entreprise de 70 personnes tourne
            avec 3 ou 4 logiciels — pas 23.
          </li>
          <li>
            Remplace le reste par UNE seule plateforme : HubSpot.
            <p className="mt-3">
              HubSpot, c’est la suite que le fil Reddit nomme pour consolider
              tout : marketing, ventes, service, contenu et données, dans un
              seul outil. Le CRM est gratuit jusqu’à 2 utilisateurs et 1 000
              contacts, sans carte, sans limite de temps. La plateforme
              Starter coûte 20 $ US par siège par mois (prix affiché ; 7 $ US
              par siège pour les nouveaux clients, avec facturation annuelle,
              offre limitée) et inclut 1 000 contacts marketing.
            </p>
            <p className="mt-3">
              {/* TODO : remplacer par le lien affilié Impact quand le compte est approuvé — programme HubSpot : 30 % récurrent jusqu'à 1 an, jusqu'à 1 000 $+ par vente */}
              <a
                href="https://www.hubspot.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8112D] font-semibold hover:underline"
              >
                Voir HubSpot →
              </a>
            </p>
            <p className="mt-2 text-base text-zinc-500">
              Ce lien est un lien affilié : si tu t’inscris par là, le site
              touche une commission, sans que ça te coûte plus cher.
            </p>
            <p className="mt-3">
              Pour les ventes seulement, le fil nomme aussi Instantly et
              Fuseau. Et pour les plus techniques : bâtir sa propre solution,
              comme le propose un commentaire à 64 votes.
            </p>
          </li>
        </ol>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Une entreprise de 70 personnes tourne avec 3 ou 4 logiciels, pas
          23. C’est le commentaire le plus voté du fil (131 votes) : « à 12,
          tu payes pour la commodité et pour ne pas former ton monde ». Moins
          d’outils, moins de factures — et le travail se fait pareil.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L’erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          Ne va pas acheter un 24e outil pour gérer tes 23 abonnements.
          Aucune app de suivi n’est recommandée dans les commentaires du fil
          — parce qu’elle ne règle rien. Ce qu’il faut, c’est consolider :
          moins d’outils, pas plus d’outils.
        </p>
      </section>

      {/* PARTAGE + AUTRES PROBLÈMES */}
      <section className="bg-black text-white rounded-2xl border border-[#E8112D]/50 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold">Partage</h2>
        <p className="text-zinc-300">
          Si ça peut aider quelqu’un de ton entourage, partage cette page.
        </p>
        <p className="font-semibold text-zinc-100">Autres problèmes :</p>
        <ul className="space-y-2">
          <li>
            <Link
              href="/EMPIREBUSINESS/abonnements-perso-oublies"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Netflix, Spotify, le gym... tu les payes encore ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/ou-passe-ton-argent"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu sais pas où passe ton argent chaque mois ? →
            </Link>
          </li>
        </ul>
        <p className="pt-2">
          <Link
            href="/EMPIREBUSINESS/presentation"
            className="text-zinc-300 font-semibold hover:underline"
          >
            ← Retour à EMPIRE BUSINESS
          </Link>
        </p>
      </section>
    </div>
  );
}
