import React from "react";
import Link from "next/link";

export default function SpottedEntrepriseHome() {
  return (
    <div className="space-y-12">
      {/* HERO — LE GROS TITRE ET L'ACCROCHE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Les pièges invisibles qui coûtent cher aux petites entreprises et aux
          travailleurs autonomes
        </h1>
        <div className="space-y-2 text-lg text-slate-700">
          <p>
            Tu payes pour des choses que tu n'utilises plus. Ton logiciel
            te coûte plus cher que ce qu'il devrait. La banque reprend ton
            argent sans te le demander.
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
            href="/spottedentreprise/abonnements-dans-le-vide"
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

          {/* 2. QuickBooks coûte plus cher quand ton équipe grandit */}
          <Link
            href="/spottedentreprise/quickbooks-hausse-equipe"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                2. Logiciels
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                QuickBooks coûte plus cher quand ton équipe grandit
              </h3>
              <p className="text-sm text-slate-600">
                85 $ pour 3 personnes, 140 $ pour 4, 340 $ pour 6. Beaucoup de
                monde paye le gros plan sans en avoir besoin.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment payer moins, sans changer de logiciel →
            </p>
          </Link>

          {/* 3. Le chargeback : la banque reprend ton argent */}
          <Link
            href="/spottedentreprise/chargeback-banque-reprend-argent"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                3. Paiements
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Le chargeback : la banque reprend ton argent
              </h3>
              <p className="text-sm text-slate-600">
                Ton client a reçu sa commande, et la banque lui redonne son
                argent quand même — même avec ta preuve de livraison.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te protéger →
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