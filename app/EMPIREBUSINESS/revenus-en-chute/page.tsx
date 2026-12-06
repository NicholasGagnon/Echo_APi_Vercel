/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/revenus-en-chute
  URL : https://echosai.ca/EMPIREBUSINESS/revenus-en-chute
  Titre : Ton resto ou ton gym a perdu la moitié de ses revenus — voici comment trouver pourquoi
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
    "Ton resto ou ton gym a perdu la moitié de ses revenus — voici comment trouver pourquoi | EMPIRE BUSINESS",
  description:
    "Tes revenus ont chuté de moitié depuis l'an dernier, sans raison claire. Voici comment vérifier si tes clients te trouvent encore, demander des avis, et négocier ton loyer.",
  openGraph: {
    title:
      "Ton resto ou ton gym a perdu la moitié de ses revenus — voici comment trouver pourquoi",
    description:
      "Tes revenus ont chuté de moitié depuis l'an dernier, sans raison claire. Voici comment vérifier si tes clients te trouvent encore, demander des avis, et négocier ton loyer.",
    url: "https://echosai.ca/EMPIREBUSINESS/revenus-en-chute",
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
    title: "Ton resto ou ton gym a perdu la moitié de ses revenus — voici comment trouver pourquoi",
    description: "Tes revenus ont chuté de moitié depuis l'an dernier, sans raison claire. Voici comment vérifier si tes clients te trouvent encore, demander des avis, et négocier ton loyer.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function RevenusEnChute() {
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
            8. Revenus
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton resto ou ton gym a perdu la moitié de ses revenus — voici
            comment trouver pourquoi
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as un commerce ? Tes revenus ont chuté de moitié depuis
            l&apos;an dernier, sans raison claire. Tu n&apos;es pas seul — et
            ce n&apos;est pas juste la compétition. Voici comment trouver
            pourquoi.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un proprio de commerce raconte : son commerce est ouvert
          depuis 10 ans, et ses revenus ont toujours été stables. Cette
          année, ils ont chuté de moitié par rapport à l&apos;an dernier. Il
          le dit comme ça : « I am down 50% revenue over this time last year!
          I&apos;ve been open for 10 years and it&apos;s been pretty
          consistent. »
        </p>
        <p className="text-lg text-zinc-300">
          Oui, quelques compétiteurs ont ouvert à côté — mais 50 %, ça
          n&apos;a pas de sens juste pour ça. Et là, il doit demander à son
          proprio de lui pardonner une partie de son loyer ce mois-ci : « I
          gotta ask my landlord to forgive some of my rent this month.
          It&apos;s real rough out here. » 171 personnes ont commenté — parce
          que beaucoup de commerces vivent la même chute, sans comprendre
          pourquoi.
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
            Tes clients ne te trouvent plus : ta fiche Google est
            incomplète ou vieille, et les nouveaux clients vont chez le
            compétiteur qui a plus d&apos;avis.
          </li>
          <li>
            Les habitudes changent : les gens cherchent sur Google avant de
            sortir, et ils lisent les avis avant de choisir.
          </li>
          <li>
            Un compétiteur qui ouvre à côté, ça se sent tout de suite —
            surtout s&apos;il a une belle fiche et plein d&apos;avis récents.
          </li>
          <li>
            Les prix et les avis font la différence : à offre égale, on
            choisit celui qui a 4,8 étoiles et 200 avis.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC NICEJOB ET SYNUP */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec NiceJob et Synup
        </h2>
        <p className="text-lg text-zinc-300">
          Avant de baisser tes prix ou de dépenser en pub, vérifie trois
          choses : est-ce qu&apos;on te trouve, est-ce qu&apos;on te
          recommande, et est-ce que ton loyer peut respirer.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie ta fiche Google Business Profile — c&apos;est gratuit. Ta
            fiche Google, c&apos;est la page qui apparaît quand quelqu&apos;un
            cherche ton commerce sur Google ou sur Maps. Réclame-la si ce
            n&apos;est pas fait, complète ta catégorie, tes horaires, tes
            photos, et réponds aux avis. C&apos;est l&apos;étape n° 1, avant
            tout outil payant.
          </li>
          <li>
            Demande des avis à tes clients réguliers — NiceJob automatise ça :
            après chaque visite, le client reçoit une demande d&apos;avis.
            Starter 95 $ par mois, Pro 135 $ par mois, essai gratuit de 14
            jours, sans contrat. À noter : le prix a changé, l&apos;ancien
            prix de 75 $ n&apos;existe plus.
          </li>
          <li>
            Surveille ta visibilité locale — Synup (Solo 49 $ par mois, 39 $
            en annuel) : il vérifie que ton commerce apparaît partout pareil
            — Google, annuaires, réseaux — il suit tes avis et ton classement
            local. Honnêtement, BrightLocal fait la même chose (Track 41 $
            par mois), mais son programme d&apos;affiliation a fermé le 28
            novembre 2026 — on te le dit parce qu&apos;on ne touche rien
            dessus. Whitespark, une compagnie canadienne d&apos;Edmonton,
            offre la gestion de ta fiche dès 1 $ par emplacement par mois.
          </li>
          <li>
            Pour le loyer : demande un répit chiffré — par exemple 15 % de
            moins pendant 3 à 6 mois — en échange d&apos;une contrepartie,
            comme prolonger ton bail. Apporte tes chiffres de revenus en
            preuve, et mets tout par écrit. Au Québec, les baux commerciaux
            se négocient : le Code civil du Québec (articles 1851 à 1891)
            dit que les règles sont supplétives — ça veut dire qu&apos;on
            peut s&apos;entendre autrement. Aide gratuite : le programme «
            PME en mouvement » du Conseil québécois du commerce de détail
            offre jusqu&apos;à 15 heures avec un avocat, gratuit — mais
            seulement pour les commerces de détail de Montréal.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié NiceJob (15 % à 25 % via PartnerStack, cookie 90 jours — https://get.nicejob.com/partners). */}
          <a
            href="https://get.nicejob.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir NiceJob →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu t&apos;abonnes, on touche une
          commission de 15 % à 25 %, et ça ne te coûte pas plus cher.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié Synup (30 % récurrent, cookie 90 jours — https://synup.com/affiliates). */}
          <a
            href="https://synup.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir Synup →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu t&apos;abonnes, on touche une
          commission de 30 %, et ça ne te coûte pas plus cher.
        </p>
        <p className="text-lg text-zinc-300">
          Un avertissement : Podium, qu&apos;on voit souvent, coûte environ
          400 $ à 600 $ par mois avec un contrat de 12 mois — trop cher pour
          un commerce qui vient de perdre la moitié de ses revenus.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, les proprios qui ont regardé leur fiche Google et leurs
          avis ont compris pourquoi les clients allaient ailleurs — et ceux
          qui ont demandé un répit de loyer avec leurs chiffres en main ont
          eu une vraie discussion avec leur proprio, au lieu d&apos;un simple
          non.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de baisser tes prix en panique — tu
          gagnes moins par client sans régler le vrai problème, qui est
          qu&apos;on ne te trouve plus. Et l&apos;autre erreur, c&apos;est de
          dépenser en pub avant de vérifier ta fiche Google : la pub amène
          des gens sur une fiche vide.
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
              href="/EMPIREBUSINESS/vente-entreprise-non-payee"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu as vendu ton entreprise et les acheteurs ne paient plus ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/impots-6-ans-arc"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu n&apos;as pas déclaré tes impôts depuis 6 ans ? →
            </Link>
          </li>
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
              href="/EMPIREBUSINESS/site-web-poursuites"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails →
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
