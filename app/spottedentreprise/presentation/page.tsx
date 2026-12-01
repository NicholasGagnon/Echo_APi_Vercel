import React from "react";
import Link from "next/link";

export default function SpottedEntrepriseHome() {
  return (
    <div className="space-y-6">
      {/* HERO — LE GROS TITRE ET L'ACCROCHE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Les pièges invisibles qui coûtent cher aux petites entreprises et aux
          travailleurs autonomes
        </h1>
        <div className="space-y-2 text-lg text-slate-700">
          <p>
            Tu payes pour des choses que tu n'utilises plus. L'app la plus
            connue pour retrouver tes abonnements ne marche pas au Canada. Tu
            ne sais pas où passe ton argent chaque mois.
          </p>
          <p className="font-semibold text-slate-900">
            Ici, on te montre le vrai problème — et voici comment le régler.
          </p>
        </div>
        <div>
          <a
            href="#lancement"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-3 rounded-xl transition"
          >
            Voir les problèmes les plus fréquents
          </a>
        </div>
      </section>

      {/* PREMIER BLOC — LES 3 PROBLÈMES DE LANCEMENT */}
      <section id="lancement" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Commence par ceux-là
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 1. Les abonnements que tu payes dans le vide */}
          <Link
            href="/spottedentreprise/abonnements-payes-dans-le-vide"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                1. Abonnements
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Les abonnements que tu payes dans le vide
              </h3>
              <p className="text-sm text-slate-600">
                Des logiciels et des services que tu ne te sers plus, mais qui
                continuent de sortir de ton compte chaque mois.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment les retrouver →
            </p>
          </Link>

          {/* 2. Netflix, Spotify, le gym... tu les payes encore ? */}
          <Link
            href="/spottedentreprise/abonnements-perso-oublies"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                2. Abonnements perso
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Netflix, Spotify, le gym... tu les payes encore ?
              </h3>
              <p className="text-sm text-slate-600">
                Des abonnements que t'as oubliés, qui passent chaque mois.
                Voici ce que les Canadiens utilisent pour vrai.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici ce que les Canadiens utilisent →
            </p>
          </Link>

          {/* 3. Tu sais pas où passe ton argent chaque mois ? */}
          <Link
            href="/spottedentreprise/ou-passe-ton-argent"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                3. Budget
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Tu sais pas où passe ton argent chaque mois ?
              </h3>
              <p className="text-sm text-slate-600">
                L'argent rentre, l'argent sort, et à la fin du mois, tu sais
                pas où il est passé.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment le suivre →
            </p>
          </Link>
        </div>
      </section>

      {/* DEUXIÈME VAGUE — 3 NOUVEAUX PROBLÈMES (1er déc. 2026) */}
      <section id="suite" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">La suite</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 4. BMO veut 7 000 $ bloqués */}
          <Link
            href="/spottedentreprise/bmo-frais-compte"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                4. Banque
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                BMO veut 7 000 $ bloqués sinon 30,95 $ par mois
              </h3>
              <p className="text-sm text-slate-600">
                À partir du 1er février, ta banque veut plus d'argent bloqué
                à 0 % pour t'éviter des frais.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment garder ton compte gratuit →
            </p>
          </Link>

          {/* 5. Ton gros client vient de passer à Net90 */}
          <Link
            href="/spottedentreprise/facture-net90"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                5. Clients
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton gros client vient de passer à Net90
              </h3>
              <p className="text-sm text-slate-600">
                Ta facture de 60 000 $ attend 60 jours de plus, mais toi tu
                dois payer tes fournisseurs tout de suite.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te faire payer quand même →
            </p>
          </Link>

          {/* 6. Un cabinet a poursuivi 155 sites web */}
          <Link
            href="/spottedentreprise/site-web-poursuites"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                6. Site web
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Un cabinet a poursuivi 155 sites web en 1 an
              </h3>
              <p className="text-sm text-slate-600">
                Toujours les 2 mêmes détails : des images sans description
                et des liens qui ne disent pas où ils mènent.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment vérifier le tien →
            </p>
          </Link>
        </div>
      </section>

      {/* DEUXIÈME BLOC — PROBLÈMES D'AFFAIRES */}
      <section
        id="affaires"
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
      >
        <h2 className="text-xl font-extrabold text-slate-900">
          Problèmes d'affaires
        </h2>
        <p className="text-slate-700">
          Abonnements, logiciels, frais, paiements, clients : tout ce qui te
          coûte de l'argent sans que tu t'en rendes compte, et voici
          comment régler ça un problème à la fois.
        </p>
      </section>

      {/* TROISIÈME BLOC — VIE QUOTIDIENNE */}
      <section
        id="quotidien"
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
      >
        <h2 className="text-xl font-extrabold text-slate-900">
          Vie quotidienne
        </h2>
        <p className="text-slate-700">
          Des questions simples, des réponses claires. Pas de blabla, juste ce
          qu'il faut savoir.
        </p>
      </section>

      {/* EN BAS DE LA PAGE — C'EST QUOI CE SITE */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-extrabold">
          C'est quoi, Spotted Entreprise ?
        </h2>
        <p className="text-slate-300">
          On trouve de vrais problèmes dont les vraies entreprises parlent. On
          cherche la vraie cause. Et on t'explique, en mots simples, voici
          comment régler ça.
        </p>
        <p className="font-semibold text-amber-400">
          Un nouveau problème, une solution claire. C'est tout.
        </p>
      </section>
    </div>
  );
}