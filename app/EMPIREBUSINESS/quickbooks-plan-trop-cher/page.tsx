/*
  INFO PAGE — EMPIRE BUSINESS (vague 4, post #13)
  Page : /EMPIREBUSINESS/quickbooks-plan-trop-cher
  URL : https://echosai.ca/EMPIREBUSINESS/quickbooks-plan-trop-cher
  Titre : QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer à 220 $ — voici comment vérifier si tu peux descendre d'un plan
  Preuve Reddit (lecture directe dans le navigateur, 1er déc. 2026) :
  - Fil : r/QuickBooks, u/mattyrzew, 29 juil. 2026, 72 votes, 77 commentaires —
    https://www.reddit.com/r/QuickBooks/comments/1va6t6d/41_price_increase/
    Titre : « 41% price increase!!! ». Facturé 140 $/mois pour un abonnement à
    115 $/mois ; le site dit 4 articles, il n'en voit que 2. Citation exacte :
    « I'd expect a 41% increase in functionality ».
    PRÉCISION : le « 41 % » du titre ne colle pas avec les chiffres du corps
    (115 → 140 $ = environ 22 %) ; un commentateur l'a souligné, l'auteur a
    répondu qu'il était parti de 90 $/mois. L'article utilise 90 $ → 140 $ et
    ne présente PAS « 41 % » comme un fait vérifié.
  - Candidat secondaire (réserve seulement) : « QB 2024 Renewal prices
    (including payroll) have SKYROCKETED! », 14 juil. 2026, 38 votes,
    83 commentaires.
  Solution (vérifiée) : descendre de plan après vérification en 2 minutes.
  Prix CANADIENS vérifiés sur la page d'Intuit Canada (lue directement le
  1er déc. 2026) : Lite 20 $, EasyStart 30 $, Essentials 70 $ (3 utilisateurs),
  Plus 110 $ (5), Advanced 220 $ (25), en $ CA. Le piège : 6e utilisateur →
  Advanced = +110 $/mois = 1 320 $/an ; descendre Advanced → Plus sauve 1 320 $/an.
  Les chiffres du top10 (85 $/140 $/340 $) sont les prix AMÉRICAINS — ne pas
  les utiliser ici. Pas d'affiliation vérifiée pour cet article.
  NON VÉRIFIÉ (absent de l'article) : une hausse canadienne en août 2026 et
  une échéance « avant le 1er janvier ».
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
    "QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer à 220 $ — voici comment vérifier si tu peux descendre d'un plan | EMPIRE BUSINESS",
  description:
    "QuickBooks te coûte 110 $ par mois pour 5 personnes, et la 6e personne te fait passer à 220 $. Beaucoup de monde paye le gros plan sans utiliser ce qu'il offre. Voici comment vérifier si tu peux descendre d'un plan.",
  openGraph: {
    title:
      "QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer à 220 $ — voici comment vérifier si tu peux descendre d'un plan",
    description:
      "QuickBooks te coûte 110 $ par mois pour 5 personnes, et la 6e personne te fait passer à 220 $. Beaucoup de monde paye le gros plan sans utiliser ce qu'il offre. Voici comment vérifier si tu peux descendre d'un plan.",
    url: "https://echosai.ca/EMPIREBUSINESS/quickbooks-plan-trop-cher",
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
    title: "QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer à 220 $ — voici comment vérifier si tu peux descendre d'un plan",
    description: "QuickBooks te coûte 110 $ par mois pour 5 personnes, et la 6e personne te fait passer à 220 $. Beaucoup de monde paye le gros plan sans utiliser ce qu'il offre. Voici comment vérifier si tu peux descendre d'un plan.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function QuickbooksPlanTropCher() {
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
            13. QuickBooks
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer
            à 220 $ — voici comment vérifier si tu peux descendre d&apos;un
            plan
          </h1>
          <p className="text-lg text-zinc-200">
            QuickBooks te coûte 110 $ par mois pour 5 personnes. La 6e
            personne te fait passer à 220 $. Et beaucoup de monde paye le
            gros plan sans utiliser ce qu&apos;il offre. Voici comment
            vérifier si tu peux descendre d&apos;un plan et sauver plus de
            1 000 $ par année.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un utilisateur de QuickBooks raconte sa facture : il
          payait 90 $ par mois, et il est rendu à 140 $ par mois. Le site de
          QuickBooks lui dit qu&apos;il est abonné à 4 articles, mais il
          n&apos;en voit que 2. Son titre : « 41% price increase!!! » — avec
          trois points d&apos;exclamation. Et il résume son attente comme ça :
          « I&apos;d expect a 41% increase in functionality » — en clair, si
          le prix monte de 41 %, les fonctions devraient monter de 41 % aussi.
        </p>
        <p className="text-lg text-zinc-300">
          Petite précision d&apos;honnêteté : le « 41 % » du titre ne colle
          pas avec ses propres chiffres — passer de 115 $ à 140 $, ça fait
          environ 22 %. Un lecteur l&apos;a remarqué dans les commentaires,
          et l&apos;auteur a répondu qu&apos;il était parti de 90 $ par mois.
          On garde donc ses vrais chiffres : 90 $ → 140 $ par mois. Le fil a
          réuni 72 votes et 77 commentaires, et il n&apos;est pas seul : un
          autre utilisateur raconte qu&apos;il est passé de 75 $ à 171 $ par
          mois, après 25 ans sur QuickBooks, avec de la pression pour passer
          au plan Plus.
        </p>
        <p className="text-lg text-zinc-300">
          Voici les prix canadiens affichés par Intuit — en dollars
          canadiens, avant taxes :
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>Lite : 20 $ par mois, 1 utilisateur.</li>
          <li>EasyStart : 30 $ par mois, 1 utilisateur.</li>
          <li>
            Essentials : 70 $ par mois, jusqu&apos;à 3 utilisateurs — factures
            fournisseurs, plusieurs devises, suivi du temps.
          </li>
          <li>
            Plus : 110 $ par mois, jusqu&apos;à 5 utilisateurs — inventaire,
            rentabilité des projets.
          </li>
          <li>
            Advanced : 220 $ par mois, jusqu&apos;à 25 utilisateurs.
          </li>
        </ul>
        <p className="text-lg text-zinc-300">
          Le piège : le 4e utilisateur te force à passer d&apos;Essentials
          (70 $) à Plus (110 $) — 40 $ de plus par mois. Et le 6e
          utilisateur te force à passer de Plus (110 $) à Advanced (220 $)
          — 110 $ de plus par mois, soit 1 320 $ par année, pour UNE
          personne de plus. Tu payes pour 25 places quand tu en utilises 6.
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
            QuickBooks ne vend pas des places une par une. Il vend des plans
            avec un nombre de places fixe : 1, 3, 5, 25. Une personne de
            plus, et tu changes de plan — pas de petite augmentation, un
            saut.
          </li>
          <li>
            Au début, tu prends le gros plan « au cas où » — pour
            l&apos;inventaire, pour les projets, pour grandir. Et ensuite,
            ton équipe grandit d&apos;une personne, puis d&apos;une autre,
            et tu ne regardes plus jamais quel plan tu as vraiment besoin.
          </li>
          <li>
            Les nouveaux clients voient un prix en promotion — 90 % de
            rabais les 6 premiers mois. Le vrai prix arrive après, et
            personne ne te prévient que ton plan ne correspond plus à ce
            que tu utilises.
          </li>
          <li>
            Et ton comptable a son accès gratuit, il ne compte pas dans tes
            places. Beaucoup de monde ne le sait pas — et paye un plan plus
            gros juste pour son comptable.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE — LA VÉRIFICATION EN 2 MINUTES */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, en 2 minutes
        </h2>
        <p className="text-lg text-zinc-300">
          Tu n&apos;as pas besoin de changer de logiciel. Tu as juste besoin
          de vérifier si ton plan correspond à ce que tu utilises vraiment.
          Voici comment.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Compte les personnes qui se connectent vraiment à QuickBooks
            chaque mois — pas celles qui ont un compte, celles qui
            l&apos;ouvrent pour vrai. Ton comptable ne compte pas : son
            accès est gratuit.
          </li>
          <li>
            Regarde ce que tu utilises vraiment : est-ce que tu suis ton
            inventaire dans QuickBooks ? Est-ce que tu suis la rentabilité
            de tes projets ? Est-ce que tu factures en dollars américains ?
            Est-ce que tu gères des factures de fournisseurs ? Note ce que
            tu touches chaque mois — et ce que tu n&apos;as jamais touché.
          </li>
          <li>
            Trouve le plus petit plan qui couvre ce que tu utilises : 1
            personne et juste des factures → EasyStart, 30 $ par mois. 3
            personnes ou moins, avec factures fournisseurs ou dollars
            américains → Essentials, 70 $ par mois. Inventaire ou projets
            → Plus, 110 $ par mois. 25 personnes → Advanced, 220 $ par
            mois.
          </li>
          <li>
            Descends de plan dans tes paramètres — ça prend effet au
            prochain cycle de facturation, pas tout de suite. Avant de
            descendre, exporte tes rapports du gros plan (inventaire,
            projets) : tu perds l&apos;accès à ces fonctions en descendant.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Ce que ça sauve, par année : passer d&apos;Advanced (220 $) à
          Plus (110 $), c&apos;est 1 320 $ par année. Passer de Plus (110 $)
          à Essentials (70 $), c&apos;est 480 $ par année. Passer
          d&apos;Essentials (70 $) à EasyStart (30 $), c&apos;est 480 $ par
          année. Et si tu payes à l&apos;année plutôt qu&apos;au mois,
          c&apos;est environ 10 % de moins.
        </p>
        <p className="text-lg text-zinc-300">
          Et si tu veux comparer avec un autre logiciel : Xero Standard
          coûte 60 $ par mois, et il n&apos;a pas de limite
          d&apos;utilisateurs — la 6e personne ne te coûte rien de plus.
          Ça vaut le coup de regarder, surtout si ton équipe va continuer
          de grandir.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://quickbooks.intuit.com/ca/pricing/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir les prix QuickBooks Canada →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié. La solution ici, c&apos;est
          de descendre de plan — on ne gagne rien si tu payes QuickBooks
          moins cher, et c&apos;est honnête de le dire. Les prix sont ceux
          affichés par Intuit Canada, en dollars canadiens, avant taxes.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Dans les commentaires, personne ne défend la hausse. Le commentaire
          le plus voté résume l&apos;impression générale : ils augmentent
          les prix parce qu&apos;ils le peuvent. L&apos;auteur répond
          qu&apos;on peut partir — il cherche d&apos;autres options.
          D&apos;autres racontent que les nouvelles fonctions
          d&apos;intelligence artificielle sont imposées à des gens qui
          n&apos;en veulent pas, et qu&apos;un robot qui devait aider prend
          trois fois plus de temps pour dupliquer une facture. Un autre dit
          que QuickBooks n&apos;augmente rien d&apos;autre que la
          frustration, la colère et les prix.
        </p>
        <p className="text-lg text-zinc-300">
          Dans les commentaires, les gens parlent de partir ou de chercher
          ailleurs — l&apos;auteur lui-même cherche d&apos;autres options.
          Et pour ceux qui restent chez QuickBooks, la première chose à
          faire, c&apos;est de vérifier leur plan : c&apos;est exactement ce
          que la section plus haut t&apos;aide à faire, en 2 minutes, avec
          les prix canadiens.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de payer le gros plan « au cas où »
          pendant des années sans jamais vérifier. Le plan que tu avais
          besoin il y a 2 ans, ce n&apos;est pas forcément celui dont tu as
          besoin aujourd&apos;hui. Et l&apos;autre erreur, c&apos;est de
          descendre de plan sans exporter tes rapports d&apos;abord : une
          fois descendu, tu perds l&apos;accès à l&apos;inventaire et aux
          projets — exporte avant, pas après.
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
              href="/EMPIREBUSINESS/chargeback-preuve-livraison"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton client a reçu sa commande et la banque a repris tes
              2 400 $ ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/300-vs-8000-refaire-soi-meme"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par
              mois ? →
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
              href="/EMPIREBUSINESS/facture-net90"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton gros client vient de passer à Net90 — ta facture attend 60
              jours de plus →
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
