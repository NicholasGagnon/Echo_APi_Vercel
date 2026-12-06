/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/impots-6-ans-arc
  URL : https://echosai.ca/EMPIREBUSINESS/impots-6-ans-arc
  Titre : Tu n'as pas déclaré tes impôts depuis 6 ans — voici comment t'en sortir avec l'ARC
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
    "Tu n'as pas déclaré tes impôts depuis 6 ans — voici comment t'en sortir avec l'ARC | EMPIRE BUSINESS",
  description:
    "Tu as reçu une lettre de l'ARC qui te demande de produire tes déclarations ? Voici comment produire 6 années, utiliser le programme de divulgations volontaires, et payer ce que tu dois en versements.",
  openGraph: {
    title:
      "Tu n'as pas déclaré tes impôts depuis 6 ans — voici comment t'en sortir avec l'ARC",
    description:
      "Tu as reçu une lettre de l'ARC qui te demande de produire tes déclarations ? Voici comment produire 6 années, utiliser le programme de divulgations volontaires, et payer ce que tu dois en versements.",
    url: "https://echosai.ca/EMPIREBUSINESS/impots-6-ans-arc",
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
    title: "Tu n'as pas déclaré tes impôts depuis 6 ans — voici comment t'en sortir avec l'ARC",
    description: "Tu as reçu une lettre de l'ARC qui te demande de produire tes déclarations ? Voici comment produire 6 années, utiliser le programme de divulgations volontaires, et payer ce que tu dois en versements.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function Impots6AnsArc() {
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
            10. Impôts
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Tu n&apos;as pas déclaré tes impôts depuis 6 ans — voici comment
            t&apos;en sortir avec l&apos;ARC
          </h1>
          <p className="text-lg text-zinc-200">
            Ça fait des années que tu n&apos;as pas déclaré tes impôts ? Et
            là, l&apos;ARC t&apos;envoie une lettre ? Tu n&apos;es pas seul —
            et il y a une façon de t&apos;en sortir. Voici comment.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, quelqu&apos;un raconte : ça fait 6 ans qu&apos;il
          n&apos;a pas déclaré ses impôts, et il vient de recevoir une lettre
          de l&apos;ARC qui lui demande de les produire. Il le dit comme ça :
          « I haven&apos;t filed for the past six years. I got a letter
          demanding to file for those years. »
        </p>
        <p className="text-lg text-zinc-300">
          Il gagnait entre 60 000 $ et 75 000 $ par année, une année sur
          l&apos;assurance-emploi, il vit de paie en paie, il n&apos;a pas
          d&apos;actifs — et il demande comment s&apos;en sortir et faire
          baisser ce qu&apos;il doit. Il connaît déjà le programme de
          divulgation volontaire. 309 personnes ont commenté — parce que
          beaucoup de monde a la même peur.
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
            On repousse une année, puis deux, puis les années s&apos;empilent
            et ça fait peur — alors on repousse encore.
          </li>
          <li>
            Plus on attend, plus les intérêts montent : le taux de
            l&apos;ARC sur les impôts en retard est de 7 % pour le 4e
            trimestre 2026.
          </li>
          <li>
            La lettre de l&apos;ARC n&apos;est pas une condamnation — mais
            elle change les règles du jeu, on t&apos;explique plus bas.
          </li>
          <li>
            Beaucoup de monde est dans la même situation : le fil a eu 309
            commentaires.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC LE PROGRAMME DE DIVULGATIONS VOLONTAIRES */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec le programme de divulgations volontaires
        </h2>
        <p className="text-lg text-zinc-300">
          Il y a une façon de t&apos;en sortir, en quatre étapes : rassembler
          tes feuillets, produire les 6 déclarations, demander une
          divulgation volontaire, et payer ce que tu dois — en versements si
          tu ne peux pas tout payer d&apos;un coup.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Rassemble tes feuillets — dans Mon dossier ARC, la fonction de
            remplissage automatique récupère tes T4 et tes autres feuillets.
            Tu n&apos;as pas à tout retrouver à la main.
          </li>
          <li>
            Produis les 6 déclarations — et ça peut coûter 0 $. Wealthsimple
            Tax est gratuit (plan Basic, 0 $) pour 2023, 2024 et 2025. Pour
            2020, 2021 et 2022, GenuTax est gratuit aussi (0 $) — sauf au
            Québec, parce qu&apos;il ne produit pas la TP-1 du Québec. Au
            Québec, pour les vieilles années, il faut TurboTax Bureau (Basic
            27 $) ou UFile Windows (dès 26,99 $), ou les trousses papier de
            l&apos;ARC. Honnêtement : Wealthsimple Tax ne peut plus produire
            que 2023, 2024 et 2025 — les années avant ça, il faut un autre
            logiciel. Et NETFILE ferme le 29 janvier 2027 pour les années
            2018 à 2025 — après, c&apos;est le papier.
          </li>
          <li>
            Fais une demande de divulgation volontaire — formulaire RC199, à
            envoyer en ligne dans Mon dossier ARC ou par la poste au centre
            de Shawinigan. Conditions : que ce soit volontaire (pas de
            vérification déjà ouverte contre toi), que l&apos;année soit
            échue depuis au moins 1 an, et que ton dossier soit complet —
            avec le paiement de l&apos;impôt estimé OU une demande
            d&apos;entente de paiement jointe. L&apos;ARC permet même de
            discuter anonymement avant de décider.
          </li>
          <li>
            Si tu ne peux pas tout payer d&apos;un coup : demande une entente
            de paiement — en ligne dans Mon dossier ARC, par téléphone
            automatisé au 1-866-256-1147, ou en parlant à un agent au
            1-888-863-8657. Les intérêts continuent de courir pendant
            l&apos;entente (7 %), et l&apos;ARC peut prendre tes
            remboursements futurs pour payer ta dette. Il faut aussi
            continuer de produire tes déclarations à temps.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          <strong>
            Honnêtement — la lettre change le calcul :
          </strong>{" "}
          le programme efface 100 % des pénalités dans les deux cas, mais
          pour les intérêts, ça dépend. Si l&apos;ARC ne t&apos;avait jamais
          contacté sur ce sujet, jusqu&apos;à 75 % des intérêts peuvent être
          effacés. Mais si la lettre que tu as reçue nomme le problème
          précis ou fixe une échéance, ta demande est probablement «
          sollicitée » — et là, c&apos;est seulement 25 % des intérêts. Et
          l&apos;impôt lui-même doit être payé en entier : le programme
          n&apos;efface jamais l&apos;impôt, seulement une partie des
          pénalités et des intérêts.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic00-1/ic00-1r7-voluntary-disclosures-program.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir le programme de divulgations volontaires (ARC) →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié : c&apos;est le site du
          gouvernement du Canada.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié TurboTax via CJ Affiliate (taux ~15 % rapporté par des annuaires tiers, à confirmer dans CJ avant de l'affirmer — ne pas citer de taux dans l'article). */}
          <a
            href="https://turbotax.intuit.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir TurboTax Canada →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu achètes, on touche une
          commission, et ça ne te coûte pas plus cher. Le taux exact est à
          confirmer dans CJ — on ne l&apos;affirme pas ici.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://www.wealthsimple.com/en-ca/tax"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir Wealthsimple Tax →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié pour les impôts : le
          programme de Wealthsimple porte sur les comptes
          d&apos;investissement, pas sur la production de déclarations.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Le programme de divulgations volontaires est fait pour ça : il
          existe pour les gens qui viennent d&apos;eux-mêmes corriger leurs
          déclarations, avant que l&apos;ARC vienne les chercher. Et
          l&apos;ARC permet de discuter anonymement avant de décider — tu
          peux poser tes questions sans donner ton nom.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est d&apos;attendre que la vérification soit
          ouverte — après, c&apos;est trop tard pour le programme. Et
          l&apos;autre erreur, c&apos;est de croire que le programme efface
          tout : l&apos;impôt doit être payé en entier, et si tu as reçu une
          lettre précise, ne compte pas sur 75 % d&apos;intérêts effacés.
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
              href="/EMPIREBUSINESS/associe-vendre-sa-part"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton associé veut vendre sa part et tu n&apos;as pas
              l&apos;argent pour la racheter ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/revenus-en-chute"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton resto ou ton gym a perdu la moitié de ses revenus ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/vente-entreprise-non-payee"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu as vendu ton entreprise et les acheteurs ne paient plus ? →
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
          <li>
            <Link
              href="/EMPIREBUSINESS/abonnements-perso-oublies"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Netflix, Spotify, le gym... tu les payes encore ? →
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
