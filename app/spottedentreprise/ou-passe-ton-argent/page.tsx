/*
  INFO PAGE — Spotted Entreprise (pour Gemini)
  Page : /spottedentreprise/ou-passe-ton-argent
  URL : https://echosai.ca/spottedentreprise/ou-passe-ton-argent
  Titre : Tu sais pas où passe ton argent chaque mois ?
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
    "Tu sais pas où passe ton argent chaque mois ? | Spotted Entreprise",
  description:
    "Ton argent disparaît chaque mois sans que tu saches où il va ? YNAB, l’app la plus recommandée par les Canadiens, avec un essai gratuit de 34 jours.",
  openGraph: {
    title: "Tu sais pas où passe ton argent chaque mois ?",
    description:
      "Ton argent disparaît chaque mois sans que tu saches où il va ? YNAB, l’app la plus recommandée par les Canadiens, avec un essai gratuit de 34 jours.",
    url: "https://echosai.ca/spottedentreprise/ou-passe-ton-argent",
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

export default function OuPasseTonArgent() {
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
            3. Budget
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Tu sais pas où passe ton argent chaque mois ?
          </h1>
          <p className="text-lg text-slate-200">
            Chaque dollar a un travail. Voici comment commencer.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">Le problème</h2>
        <p className="text-lg text-slate-700">
          L’argent rentre, l’argent sort, et à la fin du mois, tu sais pas où
          il est passé. Les abonnements, les petites charges, les dépenses
          qu’on oublie : ça s’additionne, sans qu’on s’en rende compte.
        </p>
        <p className="text-lg text-slate-700">
          Sur r/PersonalFinanceCanada (8 juin 2026, 87 commentaires), des
          Canadiens posent la même question — et l’outil qui revient le plus
          souvent, c’est YNAB :{" "}
          <a
            href="https://www.reddit.com/r/PersonalFinanceCanada/comments/1u0mijw/are_there_any_apps_like_rocket_money_for_canadians/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 font-semibold hover:underline"
          >
            « Y a-t-il des apps comme Rocket Money pour les Canadiens ? »
          </a>
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Pourquoi ça arrive
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>On dépense d’abord, on regarde après.</li>
          <li>
            Les abonnements passent tout seuls, tous les mois, sans qu’on les
            voie.
          </li>
          <li>
            Les vraies dépenses — les pneus d’hiver, les cadeaux, les
            assurances — arrivent d’un coup, et on n’a rien prévu.
          </li>
          <li>
            On ne donne pas de travail à son argent avant de le dépenser.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC YNAB */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Voici comment faire, avec YNAB
        </h2>
        <p className="text-lg text-slate-700">
          YNAB, c’est un budget base zéro : chaque dollar a un travail avant
          d’être dépensé. Ses 4 règles :
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-slate-700">
          <li>Donne un travail à chaque dollar.</li>
          <li>Prévois tes vraies dépenses.</li>
          <li>Roule avec les imprévus.</li>
          <li>Fais vieillir ton argent.</li>
        </ul>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-slate-700">
          <li>Essaie YNAB gratuitement pendant 34 jours, sans carte.</li>
          <li>
            Donne un travail à chaque dollar : chaque dollar a une place avant
            d’être dépensé.
          </li>
          <li>
            Mets tes abonnements en transactions programmées — c’est le truc
            d’un commentaire à 4 votes.
          </li>
          <li>
            Importe à la main si tu ne veux pas brancher ta banque. C’est la
            méthode du Québécois qui l’utilise depuis 5 ans.
          </li>
        </ol>
        <p className="text-lg text-slate-700">
          YNAB coûte 14,99 $ US par mois ou 109 $ US par année (environ 155 $
          CA par année). Essai gratuit de 34 jours, sans carte. Gratuit 1 an
          pour les étudiants. Jusqu’à 6 personnes peuvent partager un seul
          abonnement.
        </p>
        <p className="text-lg text-slate-700">
          {/* TODO : remplacer par le lien affilié quand le compte est approuvé — programme YNAB : affiliation sur invitation seulement, via ynab.com/press/partnerships — il faut postuler, pas de montant publié */}
          <a
            href="https://www.ynab.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 font-semibold hover:underline"
          >
            Voir YNAB →
          </a>
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-slate-700">
          Un utilisateur québécois (9 votes) : « J’utilise YNAB mais je
          contourne l’import automatique avec des raccourcis Apple et
          l’import manuel… Je l’utilise depuis cinq ans, ça vaut vraiment la
          peine. » Un autre (7 votes) : « #1 pour YNAB. Import manuel pour
          tout. » Les utilisateurs de YNAB sont connus pour être les plus
          fidèles de toutes les apps de budget.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-amber-50 rounded-2xl p-6 sm:p-10 border border-amber-200 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          L’erreur à éviter
        </h2>
        <p className="text-lg text-slate-700">
          Ne dis pas « je vais budgéter quand j’aurai de l’argent ». C’est le
          budget qui te montre où ton argent va. Et ne crois pas qu’il faut
          brancher ta banque : l’import manuel marche aussi bien.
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
              href="/spottedentreprise/rocket-money-canada"
              className="text-amber-400 font-semibold hover:underline"
            >
              Rocket Money ne marche pas au Canada — voici ce que les
              Canadiens utilisent →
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
