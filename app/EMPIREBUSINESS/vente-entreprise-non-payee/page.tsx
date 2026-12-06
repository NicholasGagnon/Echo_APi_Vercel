/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/vente-entreprise-non-payee
  URL : https://echosai.ca/EMPIREBUSINESS/vente-entreprise-non-payee
  Titre : Tu as vendu ton entreprise et les acheteurs ne paient plus — voici comment te faire payer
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
    "Tu as vendu ton entreprise et les acheteurs ne paient plus — voici comment te faire payer | EMPIRE BUSINESS",
  description:
    "Les acheteurs ont payé le premier versement, puis plus rien — pendant que ton ancienne entreprise continue de faire de l'argent. Voici comment sécuriser un paiement échelonné pour vrai.",
  openGraph: {
    title:
      "Tu as vendu ton entreprise et les acheteurs ne paient plus — voici comment te faire payer",
    description:
      "Les acheteurs ont payé le premier versement, puis plus rien — pendant que ton ancienne entreprise continue de faire de l'argent. Voici comment sécuriser un paiement échelonné pour vrai.",
    url: "https://echosai.ca/EMPIREBUSINESS/vente-entreprise-non-payee",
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
    title: "Tu as vendu ton entreprise et les acheteurs ne paient plus — voici comment te faire payer",
    description: "Les acheteurs ont payé le premier versement, puis plus rien — pendant que ton ancienne entreprise continue de faire de l'argent. Voici comment sécuriser un paiement échelonné pour vrai.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function VenteEntrepriseNonPayee() {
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
            9. Vente
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Tu as vendu ton entreprise et les acheteurs ne paient plus —
            voici comment te faire payer
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as vendu ton entreprise ? Les acheteurs ont payé le premier
            versement, puis plus rien — pendant que ton ancienne entreprise
            continue de faire de l&apos;argent. Voici comment te faire payer.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un vendeur raconte : après des années à bâtir son
          entreprise, il l&apos;a vendue. Les acheteurs ont payé le premier
          versement — et ensuite, plus rien. Pas un seul versement mensuel.
          Il le dit comme ça : « The buyers made the initial payment but
          haven&apos;t paid a cent of the agreed monthly installments. »
        </p>
        <p className="text-lg text-zinc-300">
          Pendant ce temps, l&apos;entreprise continue de fonctionner et
          d&apos;encaisser de l&apos;argent : « Meanwhile, the business
          continues operating and receiving customer payments. » Le vendeur a
          déjà dépensé des milliers de dollars en recouvrement, et il est
          épuisé : « We&apos;ve already spent thousands trying to recover
          what we&apos;re owed, and honestly, we&apos;re exhausted. »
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
            Un billet à ordre seul ne protège pas : c&apos;est juste une
            promesse de payer. Sans garantie derrière, c&apos;est un prêt non
            garanti — ton seul recours, c&apos;est de poursuivre.
          </li>
          <li>
            « Reprendre l&apos;entreprise » n&apos;est pas automatique :
            c&apos;est possible seulement si la vente a été documentée pour
            ça — garantie enregistrée, nantissement d&apos;actions, clause
            de défaut.
          </li>
          <li>
            Pendant que tu attends, l&apos;acheteur continue d&apos;encaisser
            l&apos;argent de l&apos;entreprise — et de le dépenser.
          </li>
          <li>
            Beaucoup de vendeurs signent vite, contents de vendre, sans
            penser à ce qui arrive si l&apos;acheteur arrête de payer.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC LAWDEPOT ET ESCROW.COM */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec LawDepot et Escrow.com
        </h2>
        <p className="text-lg text-zinc-300">
          Pour te faire payer, il faut deux choses : des papiers solides et,
          si possible, une garantie sur quelque chose de concret. Et pour une
          vente en ligne, il y a un outil qui bloque l&apos;argent.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            La leçon pour la prochaine fois — et pour renégocier maintenant :
            un paiement échelonné doit être garanti. Ça veut dire : un billet
            à ordre (la promesse de payer) + une convention de sûreté
            générale (qui met l&apos;équipement, l&apos;inventaire et les
            comptes clients en garantie) + l&apos;enregistrement au PPSA (le
            registre des garanties, en Ontario) + une garantie personnelle de
            l&apos;acheteur (ses biens personnels répondent aussi) + une
            clause de défaut et d&apos;accélération (s&apos;il manque un
            paiement, tout le solde devient exigible tout de suite). En
            Ontario, enregistrer une garantie au PPSA coûte environ 8 $ par
            année. Sans tout ça, tu n&apos;as aucun droit sur un actif
            précis.
          </li>
          <li>
            Les papiers : billet à ordre et entente d&apos;achat
            d&apos;entreprise — modèles LawDepot Canada (document unique de
            7,50 $ à 119 $, le prix exact s&apos;affiche au paiement ;
            abonnement Pro 131,88 $ par année).
          </li>
          <li>
            Pour une vente en ligne ou un site web : Escrow.com.
            L&apos;acheteur paie Escrow.com, l&apos;argent est gardé en
            fiducie, tu transfères le site, l&apos;acheteur vérifie, puis
            Escrow te paie. Honnêtement : ça ne règle PAS les versements
            mensuels d&apos;une PME physique — l&apos;escrow standard,
            c&apos;est un paiement unique bloqué jusqu&apos;au transfert
            complet. Le seul service à versements d&apos;Escrow.com concerne
            les noms de domaine, pas une boutique ou un resto. Pour les
            frais, va voir le calculateur officiel — les pages
            d&apos;Escrow.com n&apos;affichent pas la même grille. Et oui, ça
            marche au Canada : l&apos;entité canadienne est enregistrée
            auprès de FINTRAC.
          </li>
          <li>
            Un avocat abordable : une consultation d&apos;une heure coûte 65 $
            (LawTap), et un cabinet comme Treadstone (Ontario) fait un
            achat/vente simple à partir de 3 388,87 $ taxes incluses.
            Honnêtement : un forfait complet pour vendre une entreprise
            commence à 15 000 $ et plus — c&apos;est exactement le piège du
            fil Reddit : après avoir déjà dépensé des milliers, tu ne peux
            pas te payer ça.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié LawDepot (30 % par vente, cookie 365 jours, paiement dès 50 $ — https://www.lawdepot.ca/affiliate/index.aspx). */}
          <a
            href="https://www.lawdepot.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir LawDepot Canada →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu achètes un document, on touche
          une commission de 30 %, et ça ne te coûte pas plus cher.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : Escrow.com a un programme partenaires (https://www.escrow.com/partners) mais la commission en % n'est pas vérifiée — ne pas affirmer de chiffre. Lien normal pour l'instant. */}
          <a
            href="https://www.escrow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir Escrow.com →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié pour l&apos;instant :
          Escrow.com a un programme partenaires, mais on n&apos;a pas pu
          vérifier la commission. On te le montre parce que c&apos;est ce
          qui protège une vente en ligne.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Un cabinet d&apos;avocats ontarien raconte un vrai cas : revente de
          franchise d&apos;environ 160 000 $, financement vendeur
          d&apos;environ 100 000 $ sur 5 ans, garanti par une sûreté
          générale, un enregistrement PPSA et des garanties personnelles.
          Quand l&apos;acheteur a arrêté de payer, l&apos;entreprise a été
          rendue et le solde a été renégocié — parce que les garanties
          étaient en place. C&apos;est ça, la différence entre un billet à
          ordre seul et un billet à ordre garanti.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est d&apos;accepter un paiement échelonné sans
          aucune garantie écrite — c&apos;est exactement ce qui est arrivé
          ici. Et l&apos;autre erreur, c&apos;est d&apos;attendre des mois
          avant d&apos;agir : chaque mois sans action, l&apos;acheteur
          continue d&apos;encaisser pendant que ta créance ne bouge pas.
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
              href="/EMPIREBUSINESS/impots-6-ans-arc"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu n&apos;as pas déclaré tes impôts depuis 6 ans ? →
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
              href="/EMPIREBUSINESS/abonnements-payes-dans-le-vide"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu payes dans le vide pour des abonnements que tu n’utilises
              plus →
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
