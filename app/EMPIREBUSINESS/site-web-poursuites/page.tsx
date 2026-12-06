/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/site-web-poursuites
  URL : https://echosai.ca/EMPIREBUSINESS/site-web-poursuites
  Titre : Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails — voici comment vérifier le tien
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
    "Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails — voici comment vérifier le tien | EMPIRE BUSINESS",
  description:
    "Un seul cabinet a poursuivi 155 sites web en 1 an, toujours pour les 2 mêmes détails. Voici comment vérifier le tien gratuitement, avant que ça t'arrive.",
  openGraph: {
    title:
      "Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails — voici comment vérifier le tien",
    description:
      "Un seul cabinet a poursuivi 155 sites web en 1 an, toujours pour les 2 mêmes détails. Voici comment vérifier le tien gratuitement, avant que ça t'arrive.",
    url: "https://echosai.ca/EMPIREBUSINESS/site-web-poursuites",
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
    title: "Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails — voici comment vérifier le tien",
    description: "Un seul cabinet a poursuivi 155 sites web en 1 an, toujours pour les 2 mêmes détails. Voici comment vérifier le tien gratuitement, avant que ça t'arrive.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function SiteWebPoursuites() {
  return (
    <div className="space-y-6">
      {/* HERO — TITRE SUR LE FOND SPOTTED ENTREPRISE */}
      <section
        className="rounded-2xl p-6 sm:p-8 space-y-5 bg-cover bg-center"
        style={{
          backgroundImage: "url(/spotted-entreprise-fond.png)",
        }}
      >
        <div className="bg-black/40 rounded-xl p-4 sm:p-6 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#E8112D] text-white px-2.5 py-1 rounded">
            6. Site web poursuites
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails —
            voici comment vérifier le tien
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as un site web ? Un seul cabinet a poursuivi 155 entreprises
            parce que leurs images n’avaient pas de description. Voici
            comment vérifier le tien.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, quelqu’un a lu 20 poursuites contre des sites web,
          toutes du même cabinet d’avocats. Les 20 sont pareilles : elles
          citent toujours les 2 mêmes fautes. En anglais : « All 20 cite the
          same two problems: images with no text description, and links that
          don&apos;t say where they go. »
        </p>
        <p className="text-lg text-zinc-300">
          Les 2 fautes, c’est simple : des images sans description écrite
          derrière — une petite description que les gens ne voient pas, mais
          que les logiciels lisent à voix haute pour les personnes qui voient
          mal — et des liens qui ne disent pas où ils mènent, comme « cliquez
          ici ». Sur 12 mois, jusqu’en octobre, ce seul cabinet figure sur
          155 dossiers de poursuite. Et les proprios règlent environ
          10 000 $ pour s’en débarrasser, même après avoir fait vérifier
          leur site. Un proprio écrit : « We just ended up settling for
          10k... over something multiple audits missed. » Un audit, c’est une
          vérification complète de ton site — et même après plusieurs
          vérifications, ils avaient raté le problème.
        </p>
        <p className="text-lg text-zinc-300">
          C’est une loi américaine — la loi ADA — qui dit que les sites web
          doivent pouvoir être utilisés par tout le monde, même par les
          personnes handicapées. Si ton site vend aux États-Unis ou a des
          clients là-bas, ça peut te toucher.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Les 2 fautes sont faciles à trouver avec un logiciel : un cabinet
            peut vérifier des centaines de sites sans y passer des heures.
          </li>
          <li>
            Les poursuites sont copiées-collées : le cabinet change juste le
            nom du site et envoie la lettre.
          </li>
          <li>
            Pour un petit commerce, payer 10 000 $ pour régler ça coûte
            souvent moins cher que de se battre devant un tribunal.
          </li>
          <li>
            La plupart des proprios ne savent même pas que leur site a ces
            2 fautes — personne ne leur a jamais dit.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC WAVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec WAVE
        </h2>
        <p className="text-lg text-zinc-300">
          Commence par trouver les 2 fautes sur ton site — c’est gratuit,
          avec un petit outil qui s’ajoute à ton navigateur.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Installe l’extension WAVE — une extension, c’est un petit outil
            gratuit que tu ajoutes à ton navigateur, comme Chrome. Elle te
            montre les fautes directement sur ton site.
          </li>
          <li>
            Passe chaque page de ton site avec WAVE, et note les images sans
            description et les liens qui ne disent rien.
          </li>
          <li>
            Corrige pour vrai : écris une petite description derrière chaque
            image — par exemple « photo de notre boutique à Longueuil » — et
            réécris tes liens pour qu’ils disent où ils mènent : « voir nos
            prix » au lieu de « cliquez ici ».
          </li>
          <li>
            Si tu veux un suivi dans le temps, il y a des outils payants
            comme accessiBe ou UserWay — un widget, c’est un petit outil qui
            s’ajoute sur ton site pour aider les visiteurs qui voient mal.
            accessiBe commence à 59 $ US par mois, ou 490 $ US par année.
            UserWay commence à 490 $ US par année.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          L’outil WAVE est gratuit — c’est lui qu’il faut utiliser en
          premier. Les outils payants, c’est juste pour le suivi après.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://wave.webaim.org/extension/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Installer WAVE gratuitement →
          </a>
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par les liens affiliés quand les comptes sont approuvés — accessiBe : jusqu'à 30 % récurrent à vie, par paliers (20 % dès 0 $, 25 % dès 5 000 $ de revenus affiliés, 30 % dès 25 000 $), via PartnerStack ; UserWay : 15 % pendant 12 mois */}
          <a
            href="https://accessibe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir accessiBe →
          </a>{" "}
          <a
            href="https://userway.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir UserWay →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          WAVE est gratuit et ce n’est pas un lien affilié. Les liens
          accessiBe et UserWay sont des liens affiliés : si tu t’inscris par
          là, le site touche une commission, sans que ça te coûte plus cher.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, la réponse qui revient le plus, c’est : « Install the
          WAVE browser extension. It is free ». WAVE te montre exactement où
          sont les 2 fautes, page par page. Et corriger les 2 fautes, c’est
          du travail simple : décrire tes images et réécrire tes liens. Pas
          besoin de refaire ton site au complet.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L'erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L’erreur, c’est de croire qu’un petit outil sur ton site te
          protège d’une poursuite à lui seul. Ça ne marche pas comme ça. Le
          3 janvier 2025, l’organisme américain qui surveille la publicité —
          la FTC — a imposé 1 000 000 $ US d’amende à accessiBe elle-même,
          parce qu’elle disait que son produit rendait les sites en règle
          avec la loi. C’est faux : un outil ne remplace pas les vraies
          corrections. Et des proprios disent que même après avoir corrigé
          leur site, les lettres de demande n’ont pas arrêté. La solution,
          c’est : vérifier avec WAVE, corriger pour vrai, et refaire une
          vérification de temps en temps. Pas « installe ça et t’es
          protégé ».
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
              href="/EMPIREBUSINESS/bmo-frais-compte"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              BMO veut 7 000 $ bloqués sinon 30,95 $ par mois →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/facture-net90"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton gros client vient de passer à Net90 — ta facture attend 60
              jours de plus →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/abonnements-payes-dans-le-vide"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu payes dans le vide pour des abonnements que tu n’utilises
              plus →
            </Link>
          </li>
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
