/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/abonnements-perso-oublies
  URL : https://echosai.ca/EMPIREBUSINESS/abonnements-perso-oublies
  Titre : Netflix, Spotify, le gym... tu les payes encore ?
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
    "Netflix, Spotify, le gym... tu les payes encore ? | EMPIRE BUSINESS",
  description:
    "Netflix, Spotify, le gym... des abonnements que tu payes chaque mois sans t'en rendre compte. Voici ce que les Canadiens utilisent pour les retrouver, avec un essai gratuit de 30 jours.",
  openGraph: {
    title: "Netflix, Spotify, le gym... tu les payes encore ?",
    description:
      "Netflix, Spotify, le gym... des abonnements que tu payes chaque mois sans t'en rendre compte. Voici ce que les Canadiens utilisent pour les retrouver, avec un essai gratuit de 30 jours.",
    url: "https://echosai.ca/EMPIREBUSINESS/abonnements-perso-oublies",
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
    title: "Netflix, Spotify, le gym... tu les payes encore ?",
    description: "Netflix, Spotify, le gym... des abonnements que tu payes chaque mois sans t'en rendre compte. Voici ce que les Canadiens utilisent pour les retrouver, avec un essai gratuit de 30 jours.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function AbonnementsPersoOublies() {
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
            2. Abonnements perso
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Netflix, Spotify, le gym... tu les payes encore ?
          </h1>
          <p className="text-lg text-zinc-200">
            Des abonnements que t'as oubliés, qui passent chaque mois. Voici
            ce que les Canadiens utilisent pour vrai.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          « T'as des abonnements », ça dit rien à personne. Mais « Netflix,
          Spotify, le gym, tu les payes encore ? » — là, tu te reconnais :
          Netflix, Spotify, le gym, Amazon Prime... des petits montants qui
          passent chaque mois sur ta carte. Un essai gratuit devenu payant,
          un abonnement que tu n'utilises plus, le gym où tu vas pu — ça
          continue de sortir, mois après mois, sans que personne te le
          rappelle.
        </p>
        <p className="text-lg text-zinc-300">
          Résultat : tu payes pour des choses que tu n'utilises plus, sans
          t'en rendre compte. Et comme les montants sont petits, tu les
          remarques jamais.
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
            Les essais gratuits se renouvellent tout seuls quand tu oublies
            d'annuler.
          </li>
          <li>
            Les montants sont petits — 10, 15 $ par mois — on les remarque
            pas.
          </li>
          <li>
            Les abonnements sont éparpillés partout : pas de liste centrale,
            pas de rappel.
          </li>
          <li>
            Annuler, c'est compliqué : faut retrouver le site, le mot de
            passe, le bon menu.
          </li>
          <li>
            Résultat : tu payes des mois, parfois des années, pour des
            choses que tu n'utilises plus.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC LUNCH MONEY */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec Lunch Money
        </h2>
        <p className="text-lg text-zinc-300">
          Beaucoup de monde connaît Rocket Money pour suivre ses abonnements,
          mais il ne fonctionne pas au Canada. Voici ce que les Canadiens
          utilisent à la place.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Essaie Lunch Money gratuitement pendant 30 jours, sans carte.
          </li>
          <li>
            Importe ton relevé à la main — pas besoin de brancher ton compte
            de banque. Si tu veux, tu peux aussi brancher ta banque
            canadienne, mais c'est pas obligé.
          </li>
          <li>
            Regarde les charges qui reviennent chaque mois, et annule ce que
            tu n'utilises plus.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Lunch Money coûte 10 $ par mois, ou de 60 à 150 $ par année, au
          prix que tu choisis (100 $ par défaut). Ton prix est bloqué à vie.
          Tu payes en dollars canadiens, et les banques canadiennes sont
          supportées.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié quand le compte est approuvé — programme Lunch Money : 15 $ US par abonné payant, le lecteur obtient 2 mois gratuits, versement dès 30 $ par virement bancaire, Canada inclus */}
          <a
            href="https://lunchmoney.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir Lunch Money →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu t'inscris par là, le site
          touche une commission, sans que ça te coûte plus cher.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Un seul abonnement oublié coûte souvent plus cher que Lunch Money
          au complet. Au prix annuel minimum, 60 $ par année — 5 $ par
          mois — c'est moins cher qu'un seul abonnement oublié. Et ton prix
          est bloqué à vie : il n'augmentera jamais.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L'erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L'erreur, c'est de laisser les petits montants passer chaque mois
          sans jamais les regarder. 10 $ par mois, ça a l'air de rien — mais
          c'est 120 $ par année, pour quelque chose que tu n'utilises plus.
          Et ne branche pas ton compte de banque à une app si ça te rend
          mal à l'aise : importe ton relevé à la main, ça marche pareil.
        </p>
      </section>

      {/* PARTAGE + AUTRES PROBLÈMES */}
      <section className="bg-black text-white rounded-2xl border border-[#E8112D]/50 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold">Partage</h2>
        <p className="text-zinc-300">
          Si ça peut aider quelqu'un de ton entourage, partage cette page.
        </p>
        <p className="font-semibold text-zinc-100">Autres problèmes :</p>
        <ul className="space-y-2">
          <li>
            <Link
              href="/EMPIREBUSINESS/abonnements-payes-dans-le-vide"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu payes dans le vide pour des abonnements que tu n'utilises
              plus →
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
