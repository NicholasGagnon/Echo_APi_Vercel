/*
  INFO PAGE — Spotted Entreprise (pour Gemini)
  Page : /spottedentreprise/rocket-money-canada
  URL : https://echosai.ca/spottedentreprise/rocket-money-canada
  Titre : Rocket Money ne marche pas au Canada — voici ce que les Canadiens utilisent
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
    "Rocket Money ne marche pas au Canada — voici ce que les Canadiens utilisent | Spotted Entreprise",
  description:
    "Rocket Money ne marche pas au Canada. Voici l’app que les Canadiens utilisent pour retrouver leurs abonnements, avec un essai gratuit de 30 jours.",
  openGraph: {
    title: "Rocket Money ne marche pas au Canada — voici ce que les Canadiens utilisent",
    description:
      "Rocket Money ne marche pas au Canada. Voici l’app que les Canadiens utilisent pour retrouver leurs abonnements, avec un essai gratuit de 30 jours.",
    url: "https://echosai.ca/spottedentreprise/rocket-money-canada",
    siteName: "Spotted Entreprise",
    images: [
      {
        url: "https://echosai.ca/spotted-entreprise-fond.png",
        width: 2048,
        height: 1152,
        alt: "Spotted Entreprise — la loupe dorée sur les pièces",
      },
    ],
    locale: "fr_CA",
    type: "article",
  },
};

export default function RocketMoneyCanada() {
  return (
    <div className="space-y-12">
      {/* HERO — TITRE SUR LE FOND SPOTTED ENTREPRISE */}
      <section
        className="rounded-2xl p-6 sm:p-10 space-y-5 bg-cover bg-center"
        style={{
          backgroundImage: "url(/spotted-entreprise-fond.png)",
        }}
      >
        <div className="bg-slate-950/40 rounded-xl p-4 sm:p-6 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-1 rounded">
            2. Abonnements perso
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Rocket Money ne marche pas au Canada — voici ce que les Canadiens
            utilisent
          </h1>
          <p className="text-lg text-slate-200">
            L’app la plus connue ne marche pas ici. Voici celle que les
            Canadiens utilisent pour vrai.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">Le problème</h2>
        <p className="text-lg text-slate-700">
          Rocket Money, c’est l’app la plus connue pour retrouver ses
          abonnements. Problème : elle ne marche pas au Canada. C’est confirmé
          par des Canadiens dans deux fils Reddit.
        </p>
        <p className="text-lg text-slate-700">
          Sur r/PersonalFinanceCanada (8 juin 2026, 87 commentaires), des
          Canadiens demandent ce qu’ils peuvent utiliser à la place :{" "}
          <a
            href="https://www.reddit.com/r/PersonalFinanceCanada/comments/1u0mijw/are_there_any_apps_like_rocket_money_for_canadians/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 font-semibold hover:underline"
          >
            « Y a-t-il des apps comme Rocket Money pour les Canadiens ? »
          </a>
        </p>
        <p className="text-lg text-slate-700">
          Le commentaire le plus voté du fil (40 votes) pose la vraie
          question : « Tu vas vraiment faire confiance à une app qui n’est
          pas celle de ta banque pour se brancher à ton compte de banque ? »
          Plusieurs répondent : utilise un chiffrier ou tes relevés à la
          place.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Pourquoi ça arrive
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>
            L’app la plus connue, Rocket Money, ne marche pas au Canada.
          </li>
          <li>
            Les apps qui marchent demandent souvent de brancher ton compte de
            banque — et c’est normal de se méfier.
          </li>
          <li>
            Wealthsimple prépare un suivi d’abonnements « plus tard cette
            année », mais ce n’est pas encore là.
          </li>
          <li>
            Résultat : les Canadiens paient des abonnements oubliés, sans
            outil fait pour eux.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC LUNCH MONEY */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Voici comment faire, avec Lunch Money
        </h2>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-slate-700">
          <li>
            Essaie Lunch Money gratuitement pendant 30 jours, sans carte.
          </li>
          <li>
            Branche ta banque canadienne — ou importe ton relevé à la main si
            tu ne veux pas brancher ton compte. Le commentaire à 40 votes
            avait raison de se méfier : tu n’es pas obligé de brancher quoi
            que ce soit.
          </li>
          <li>
            Regarde les charges qui reviennent chaque mois, et annule ce que
            tu n’utilises plus.
          </li>
        </ol>
        <p className="text-lg text-slate-700">
          Lunch Money coûte 10 $ par mois, ou de 60 à 150 $ par année, au
          prix que tu choisis (100 $ par défaut). Ton prix est bloqué à vie.
          Tu payes en dollars canadiens, et les banques canadiennes sont
          supportées.
        </p>
        <p className="text-lg text-slate-700">
          {/* TODO : remplacer par le lien affilié quand le compte est approuvé — programme Lunch Money : 15 $ US par abonné payant, le lecteur obtient 2 mois gratuits, versement dès 30 $ par virement bancaire, Canada inclus */}
          <a
            href="https://lunchmoney.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 font-semibold hover:underline"
          >
            Voir Lunch Money →
          </a>
        </p>
        <p className="text-base text-slate-500">
          Ce lien est un lien affilié : si tu t’inscris par là, le site
          touche une commission, sans que ça te coûte plus cher.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-slate-700">
          Sur le fil Reddit, un Canadien dit : « Je l’utilise, c’est pas
          pire, et c’est canadien » (5 votes). Et au prix annuel minimum, 60 $
          par année — 5 $ par mois — ça coûte moins cher qu’un seul
          abonnement oublié.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-amber-50 rounded-2xl p-6 sm:p-10 border border-amber-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          L’erreur à éviter
        </h2>
        <p className="text-lg text-slate-700">
          Ne paie pas pour un outil américain qui ne marche même pas ici. Et
          ne branche pas n’importe quelle app à ta banque sans réfléchir : si
          tu ne veux pas brancher ton compte, importe ton relevé à la main.
        </p>
      </section>

      {/* PARTAGE + AUTRES PROBLÈMES */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold">Partage</h2>
        <p className="text-slate-300">
          Si ça peut aider quelqu’un de ton entourage, partage cette page.
        </p>
        <p className="font-semibold text-slate-100">Autres problèmes :</p>
        <ul className="space-y-2">
          <li>
            <Link
              href="/spottedentreprise/abonnements-payes-dans-le-vide"
              className="text-amber-400 font-semibold hover:underline"
            >
              Tu payes dans le vide pour des abonnements que tu n’utilises
              plus →
            </Link>
          </li>
          <li>
            <Link
              href="/spottedentreprise/ou-passe-ton-argent"
              className="text-amber-400 font-semibold hover:underline"
            >
              Tu sais pas où passe ton argent chaque mois ? →
            </Link>
          </li>
        </ul>
        <p className="pt-2">
          <Link
            href="/spottedentreprise/presentation"
            className="text-slate-300 font-semibold hover:underline"
          >
            ← Retour à Spotted Entreprise
          </Link>
        </p>
      </section>
    </div>
  );
}
