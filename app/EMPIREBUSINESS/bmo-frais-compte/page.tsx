/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/bmo-frais-compte
  URL : https://echosai.ca/EMPIREBUSINESS/bmo-frais-compte
  Titre : BMO veut 7 000 $ bloqués sinon 30,95 $ par mois — voici comment garder ton compte gratuit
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
    "BMO veut 7 000 $ bloqués sinon 30,95 $ par mois — voici comment garder ton compte gratuit | EMPIRE BUSINESS",
  description:
    "À partir du 1er février 2027, BMO demande 7 000 $ bloqués dans ton compte sinon tu payes 30,95 $ par mois. Voici comment garder un compte gratuit, sans laisser ton argent dormir à 0 %.",
  openGraph: {
    title:
      "BMO veut 7 000 $ bloqués sinon 30,95 $ par mois — voici comment garder ton compte gratuit",
    description:
      "À partir du 1er février 2027, BMO demande 7 000 $ bloqués dans ton compte sinon tu payes 30,95 $ par mois. Voici comment garder un compte gratuit, sans laisser ton argent dormir à 0 %.",
    url: "https://echosai.ca/EMPIREBUSINESS/bmo-frais-compte",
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
    title: "BMO veut 7 000 $ bloqués sinon 30,95 $ par mois — voici comment garder ton compte gratuit",
    description: "À partir du 1er février 2027, BMO demande 7 000 $ bloqués dans ton compte sinon tu payes 30,95 $ par mois. Voici comment garder un compte gratuit, sans laisser ton argent dormir à 0 %.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function BmoFraisCompte() {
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
            4. Banque BMO
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            BMO veut 7 000 $ bloqués sinon 30,95 $ par mois — voici comment
            garder ton compte gratuit
          </h1>
          <p className="text-lg text-zinc-200">
            Tu es chez BMO ? À partir du 1er février 2027, il te faut 7 000 $
            bloqués à 0 % sinon tu payes 30,95 $ par mois. Voici comment
            garder ton compte gratuit.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          BMO vient d’annoncer, sans faire de bruit, que pour éviter les
          frais mensuels, il faudra garder encore plus d’argent bloqué dans
          ton compte à partir du 1er février 2027. Sur Reddit, un utilisateur
          résume ça comme ça : « you’ll need to park even more dead cash at
          0% interest just to avoid paying them a monthly fee ». En clair :
          tu dois laisser ton argent dormir à 0 %, ou tu payes chaque mois.
        </p>
        <p className="text-lg text-zinc-300">Voici les nouveaux seuils :</p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Compte Premium : 7 000 $ bloqués (c’était 6 000 $), sinon
            30,95 $ par mois — 371,40 $ par année.
          </li>
          <li>
            Compte Plus : 3 500 $ bloqués (c’était 3 000 $), sinon 12,95 $
            par mois.
          </li>
          <li>
            Compte Performance : 4 500 $ bloqués (c’était 4 000 $), sinon
            17,95 $ par mois.
          </li>
        </ul>
        <p className="text-lg text-zinc-300">
          Et ce n’est pas tout : le nombre de fois que tu peux payer avec ta
          carte de débit sans frais, dans le forfait Plus, passe de 25 à 20
          par mois. Les virements sortants — l’argent que tu envoies —
          passent de 50 $ à 75 $, et les virements entrants — l’argent que
          tu reçois — de 16 $ à 17,50 $. Et les comptes chèques BMO ne
          paient AUCUN intérêt : l’argent que tu bloques pour éviter les
          frais ne te rapporte rien du tout. Un autre commentaire sur Reddit
          dit : « Nothing cures &apos;I&apos;m moving back to a real
          bank&apos; faster than a $7,000 hostage requirement just to get
          free basic chequing. »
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
            Les banques montent les seuils en douce, petit à petit — 1 000 $
            de plus ici, 500 $ de plus là.
          </li>
          <li>
            Ton argent bloqué, c’est de l’argent gratuit pour la banque :
            elle le prête, elle gagne de l’intérêt, toi tu touches 0 %.
          </li>
          <li>
            Si tu n’as pas le montant, tu payes les frais — mois après mois,
            sans t’en rendre compte.
          </li>
          <li>
            La plupart des gens ne lisent jamais l’avis de changement : ils
            le découvrent sur leur relevé.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC EQ BANK */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec EQ Bank
        </h2>
        <p className="text-lg text-zinc-300">
          Tu n’as pas besoin de garder 7 000 $ bloqués à 0 % pour avoir un
          compte gratuit. Il existe des banques en ligne sans frais mensuels
          et sans solde minimum — EQ Bank, par exemple.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Ouvre un compte personnel EQ Bank — c’est gratuit, en ligne, et
            ça prend quelques minutes.
          </li>
          <li>
            Mets ton dépôt direct chez EQ — ton dépôt direct, c’est ta paie
            déposée directement dans ton compte. C’est comme ça que tu
            touches le meilleur taux, jusqu’à 2,75 % d’intérêt.
          </li>
          <li>
            Transfère ton argent de BMO vers EQ, petit à petit ou d’un coup.
          </li>
          <li>
            Garde ton compte BMO ouvert seulement si tu en as vraiment
            besoin — sinon, chaque mois où tu n’as pas le minimum te coûte
            30,95 $.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          EQ Bank : 0 $ de frais mensuels, pas de montant minimum à garder
          dans ton compte, jusqu’à 2,75 % d’intérêt avec dépôt direct. Et si
          tu veux comparer, regarde aussi Tangerine et Wealthsimple Cash —
          eux aussi ont des comptes sans frais mensuels.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : EQ Bank n'a pas de programme affilié ouvert — parrainage seulement (20 $). Le lien ci-dessous est un lien normal. */}
          <a
            href="https://www.eqbank.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir EQ Bank →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n’est pas un lien affilié : EQ Bank n’a pas de programme
          affilié ouvert, juste du parrainage — si tu recommandes EQ à un
          ami, on peut toucher 20 $. On te le montre parce que c’est ce que
          les Canadiens utilisent pour vrai.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un utilisateur dit qu’il touche de l’intérêt sur tous
          ses comptes chez EQ, sans solde minimum — alors que chez BMO, son
          argent dormait à 0 %. La différence est simple : chez EQ, ton argent
          te rapporte quelque chose. Chez BMO, 7 000 $ bloqués, ça te
          rapporte zéro — et si tu n’as pas les 7 000 $, ça te coûte
          371,40 $ par année.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L'erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L’erreur, c’est de laisser 7 000 $ dormir à 0 % juste pour éviter
          des frais. 7 000 $ à 2,75 %, ça fait environ 192 $ par année
          d’intérêt — de l’argent que tu perds en le laissant chez BMO. Et
          l’autre erreur, c’est de ne rien faire : si tu n’as pas le minimum,
          les frais de 30,95 $ sortent chaque mois, sans que personne te
          prévienne.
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
              href="/EMPIREBUSINESS/facture-net90"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton gros client vient de passer à Net90 — ta facture attend 60
              jours de plus →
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
