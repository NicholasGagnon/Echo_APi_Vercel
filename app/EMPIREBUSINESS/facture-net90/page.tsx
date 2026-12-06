/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/facture-net90
  URL : https://echosai.ca/EMPIREBUSINESS/facture-net90
  Titre : Ton gros client vient de passer à Net90 — ta facture de 60 000 $ attend 60 jours de plus. Voici comment te faire payer quand même.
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
    "Ton gros client vient de passer à Net90 — ta facture de 60 000 $ attend 60 jours de plus. Voici comment te faire payer quand même. | EMPIRE BUSINESS",
  description:
    "Ton gros client te payait dans 30 jours, il vient de passer à 90 jours — même pour les factures déjà envoyées. Voici comment te faire payer quand même, sans attendre 3 mois.",
  openGraph: {
    title:
      "Ton gros client vient de passer à Net90 — ta facture de 60 000 $ attend 60 jours de plus. Voici comment te faire payer quand même.",
    description:
      "Ton gros client te payait dans 30 jours, il vient de passer à 90 jours — même pour les factures déjà envoyées. Voici comment te faire payer quand même, sans attendre 3 mois.",
    url: "https://echosai.ca/EMPIREBUSINESS/facture-net90",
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
    title: "Ton gros client vient de passer à Net90 — ta facture de 60 000 $ attend 60 jours de plus. Voici comment te faire payer quand même.",
    description: "Ton gros client te payait dans 30 jours, il vient de passer à 90 jours — même pour les factures déjà envoyées. Voici comment te faire payer quand même, sans attendre 3 mois.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function ClientNet90Facture() {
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
            5. Facture Net90
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton gros client vient de passer à Net90 — ta facture de 60 000 $
            attend 60 jours de plus. Voici comment te faire payer quand même.
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as une entreprise ? Ton gros client te payait dans 30 jours,
            il vient de passer à 90 jours — même pour les factures déjà
            envoyées. Voici comment te faire payer quand même.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Quand tu envoies une facture à un client, il y a un délai pour te
          payer. « Net30 », ça veut dire : ton client te paie dans 30 jours.
          « Net90 », ça veut dire : ton client te paie dans 90 jours. Un
          matin, un gros client envoie un courriel à son petit fournisseur :
          on passe de 30 jours à 90 jours pour te payer, avec effet
          immédiat — y compris les commandes déjà passées. Dont une facture
          de plus de 60 000 $ envoyée 3 jours avant.
        </p>
        <p className="text-lg text-zinc-300">
          Le fournisseur, lui, doit payer ses propres fournisseurs tout de
          suite, ou dans 30 jours maximum. Sur Reddit, il écrit : « We have
          to pay our vendors for material as cash or Net30 ». Résultat : 60
          jours de plus à attendre pour 60 000 $, pendant que tes propres
          factures, elles, n’attendent pas.
        </p>
        <p className="text-lg text-zinc-300">
          Et 90 jours, ça devient vite 100 jours. Un autre commentaire sur
          Reddit dit : « Net 90 becomes 100 and that&apos;s what put my small
          construction company out of business. » Pour une petite entreprise,
          attendre 60 jours de plus pour 60 000 $, ça peut être la fin.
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
            Les gros clients se financent sur ton dos : ils gardent ton
            argent 3 mois au lieu d’un.
          </li>
          <li>
            Toi, tu as déjà payé le matériel et tes employés — l’argent est
            sorti, mais il n’est pas rentré.
          </li>
          <li>
            Tu ne peux pas dire non : c’est ton gros client, tu as peur de le
            perdre.
          </li>
          <li>
            Et pendant que tu attends, tes propres fournisseurs, eux, veulent
            être payés à temps.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC L'AFFACTURAGE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec l’affacturage
        </h2>
        <p className="text-lg text-zinc-300">
          L’affacturage, c’est simple : une compagnie te donne ton argent
          tout de suite, moins un petit %, et c’est elle qui attend les 90
          jours à ta place. Tu n’attends plus 3 mois pour être payé.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Regarde combien ce client te doit au total. FundThrough veut au
            moins 100 000 $ de factures envers un même client pour commencer
            — une seule facture de 60 000 $ ne suffit pas à elle seule.
          </li>
          <li>
            Si tu as 100 000 $ et plus envers ce client, envoie tes factures
            à FundThrough. Ils te paient presque tout tout de suite — jusqu’à
            100 % de la facture, moins leurs frais.
          </li>
          <li>
            C’est ton client qui paie FundThrough dans 90 jours, pas toi. Et
            ton client le saura : c’est FundThrough qui l’avertit que ses
            paiements passent par eux.
          </li>
          <li>
            Tu paies les frais : de 1,9 % à 2,9 % par 30 jours. Sur
            60 000 $, à 2,9 %, ça fait 1 740 $ par mois d’attente — environ
            3 480 $ pour 60 jours.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          C’est cher — à 2,9 % par 30 jours, ça fait environ 35 % sur une
          année. C’est le prix de ne pas attendre. Ça vaut la peine quand
          l’argent te manque pour payer tes fournisseurs et tes employés.
          Ça ne vaut pas la peine pour une seule petite facture, ou si tu as
          l’argent pour attendre. Et deux choses à savoir : la construction
          et l’immobilier sont exclus, et ton client saura que tu passes par
          FundThrough.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié quand le compte est approuvé — programme FundThrough Partner Program (commission non publiée, postuler pour joindre) */}
          <a
            href="https://www.fundthrough.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir FundThrough →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu t’inscris par là, le site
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
          Sur Reddit, la réponse qui revient le plus, c’est l’affacturage —
          la compagnie qui te paie tout de suite et qui attend à ta place.
          Un utilisateur écrit : « Get a factoring company... They send us
          payment on receipt of invoice ». L’argent arrive quand tu envoies
          la facture, pas 90 jours plus tard. Pour une entreprise qui
          facture régulièrement le même gros client — 100 000 $ et plus — ça
          règle le problème d’argent qui rentre trop tard, à chaque facture.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L'erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L’erreur, c’est d’attendre en espérant que le client paie plus tôt.
          90 jours deviennent 100 jours, puis 110 — et pendant ce temps, tes
          fournisseurs ne t’attendent pas. L’autre erreur, c’est de prendre
          une marge de crédit à 20 % pour boucher le trou : une marge de
          crédit, c’est de l’argent que ta banque te prête quand tu en as
          besoin — à 20 %, ça coûte encore plus cher que l’affacturage, et la
          dette reste sur tes épaules. Et n’oublie pas : une seule facture
          de 60 000 $ ne suffit pas pour commencer avec FundThrough — il
          faut 100 000 $ et plus envers le même client.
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
              href="/EMPIREBUSINESS/site-web-poursuites"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Un cabinet a poursuivi 155 sites web en 1 an pour 2 détails →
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
