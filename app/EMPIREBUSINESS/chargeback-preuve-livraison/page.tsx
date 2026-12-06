/*
  INFO PAGE — EMPIRE BUSINESS (vague 4, post #12)
  Page : /EMPIREBUSINESS/chargeback-preuve-livraison
  URL : https://echosai.ca/EMPIREBUSINESS/chargeback-preuve-livraison
  Titre : Ton client a reçu sa commande et la banque a quand même repris tes 2 400 $ — voici comment te protéger
  Preuve Reddit (lecture directe dans le navigateur, 1er déc. 2026) :
  - Fil principal : r/smallbusiness, u/Plus-Listen-1356, 22 oct. 2026, 339 votes
    (345 sur old Reddit), 121 commentaires — https://www.reddit.com/r/smallbusiness/comments/1xcbqm0/lost_a_2400_chargeback_after_providing_signed/
    2 400 $ + 15 $ de frais perdus malgré reçus signés, photos et texto du client.
    PRUDENCE : des lecteurs du fil se demandent si c'est un repost (« karma farm ») —
    le problème est présenté honnêtement, sans présenter ce fil comme un cas vérifié à 100 %.
  - Fil compagnon : r/smallbusiness, u/TimeAbbreviations153, 16 oct. 2026, 292 votes,
    153 commentaires — https://www.reddit.com/r/smallbusiness/comments/1x7z4q8/when_did_credit_card_companies_become_judge_and/
    Commerçant familial depuis 20+ ans ; cas connu : chargeback de 35 000 $ sur un plancher
    2 ans après l'installation, client a gardé le plancher + réclamé à son assurance.
  Solution (vérifiée) : Chargeflow — 25 % de chaque chargeback récupéré, seulement si tu
  gagnes ; alertes 29 $ US ; vérification 0,10 $/commande (1 000 premières gratuites).
  Affiliation vérifiée sur chargeflow.io/partners : 25 % les 6 premiers mois, 30 %
  agences/influenceurs. Aucun compte affilié créé — Kelsie doit postuler, TODO dans le code.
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
    "Ton client a reçu sa commande et la banque a quand même repris tes 2 400 $ — voici comment te protéger | EMPIRE BUSINESS",
  description:
    "Tu as livré, le client a signé pour la livraison, et la banque a quand même repris ton argent pour le lui redonner — même avec ta preuve signée. Voici comment te protéger.",
  openGraph: {
    title:
      "Ton client a reçu sa commande et la banque a quand même repris tes 2 400 $ — voici comment te protéger",
    description:
      "Tu as livré, le client a signé pour la livraison, et la banque a quand même repris ton argent pour le lui redonner — même avec ta preuve signée. Voici comment te protéger.",
    url: "https://echosai.ca/EMPIREBUSINESS/chargeback-preuve-livraison",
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
    title: "Ton client a reçu sa commande et la banque a quand même repris tes 2 400 $ — voici comment te protéger",
    description: "Tu as livré, le client a signé pour la livraison, et la banque a quand même repris ton argent pour le lui redonner — même avec ta preuve signée. Voici comment te protéger.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function ChargebackPreuveLivraison() {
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
            12. Chargeback
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton client a reçu sa commande et la banque a quand même repris
            tes 2 400 $ — voici comment te protéger
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as vendu pour 2 400 $. Le client a reçu sa commande, il a
            signé pour la livraison. Et la banque a quand même repris ton
            argent pour le lui redonner. Même avec ta preuve signée. Voici
            comment te protéger.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un petit commerçant raconte ce qui vient de lui
          arriver. Il a vendu pour 2 400 $. Il a livré la commande, avec des
          reçus de livraison signés, des photos des produits livrés, et même
          un texto du client qui confirme qu&apos;il a bien reçu sa commande.
          Il a envoyé toutes ses preuves à la banque. Et il a perdu quand
          même : 2 400 $ partis, plus 15 $ de frais. Il lui reste le coût
          des produits sur les bras. Il se demande maintenant s&apos;il va
          continuer d&apos;accepter les cartes.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi : on ne peut pas vérifier à 100 % que
          cette histoire est vraie — des gens dans le fil lui-même se
          demandent si ce n&apos;est pas un message recopié. Mais le
          problème, lui, est bien réel : un deuxième fil, d&apos;un
          commerçant familial depuis plus de 20 ans, raconte exactement la
          même chose. Un client peut acheter pour des milliers de dollars,
          tout recevoir, et faire un chargeback après — et c&apos;est au
          marchand de prouver qu&apos;il mérite de garder l&apos;argent
          qu&apos;il a déjà gagné. Dans son fil, il raconte même un cas
          qu&apos;il connaît : un client a fait un chargeback de 35 000 $
          sur un plancher, deux ans après l&apos;installation. Le client a
          gardé le plancher, il a réclamé à son assurance, et il a été payé
          aussi. L&apos;entreprise est en poursuite.
        </p>
        <p className="text-lg text-zinc-300">
          Les deux fils ont réuni des centaines de petits commerçants — 339
          votes et 121 commentaires pour le premier, 292 votes et 153
          commentaires pour le deuxième. C&apos;est un problème qui revient
          tout le temps.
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
            Un chargeback, c&apos;est quand ton client appelle SA banque au
            lieu de t&apos;appeler toi. La banque reprend l&apos;argent de
            ton compte et le redonne au client — sans te demander ton avis
            d&apos;abord.
          </li>
          <li>
            Ta preuve de livraison ne répond qu&apos;à UNE question : « est-ce
            que le client a reçu sa commande ? ». Mais la banque peut poser
            une autre question : « est-ce que c&apos;est bien le client qui
            a payé ? » ou « est-ce que le produit ressemblait à
            l&apos;annonce ? ». Si tu envoies la preuve de livraison à la
            mauvaise question, tu perds automatiquement — même si ta preuve
            est vraie.
          </li>
          <li>
            C&apos;est la banque du client qui décide à la fin, pas ton
            vendeur de terminal de paiement, pas Shopify, pas Stripe. Et la
            banque du client penche pour son client.
          </li>
          <li>
            Tu as une date limite courte pour répondre — souvent 1 à 3
            semaines. Si tu réponds en retard, ou avec tes preuves en
            désordre, tu perds.
          </li>
          <li>
            Et même quand tu gagnes, les frais de litige — environ 15 $ —
            restent à toi. Ils ne reviennent jamais.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC CHARGEFLOW */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec Chargeflow
        </h2>
        <p className="text-lg text-zinc-300">
          Tu n&apos;as pas besoin de passer tes soirées à écrire des lettres
          de contestation. Il existe un outil qui prépare ta réponse tout
          seul, avec les bonnes preuves, au bon format, pour la bonne
          question que la banque pose — et qui l&apos;envoie avant la date
          limite.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Branche Chargeflow à ta boutique — Shopify, Stripe, PayPal,
            WooCommerce, ça se branche en quelques clics. Il lit tes
            commandes tout seul.
          </li>
          <li>
            Quand un litige arrive, Chargeflow construit ta réponse : il
            rassemble la preuve de livraison, l&apos;adresse exacte, les
            messages du client, et il écrit la lettre qui répond au code de
            litige exact — pas juste « voici ma preuve », mais « voici la
            preuve qui répond à VOTRE question ».
          </li>
          <li>
            Il envoie la réponse avant la date limite. Tu n&apos;as rien à
            faire — et tu peux suivre le litige dans ton tableau de bord.
          </li>
          <li>
            Pour les prochaines commandes, active les alertes : quand un
            client s&apos;apprête à faire un litige, tu es averti avant et
            tu peux rembourser toi-même — ça coûte moins cher qu&apos;un
            litige perdu.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Combien ça coûte ? Chargeflow ne prend que 25 % de ce qu&apos;il
          récupère pour toi — seulement quand tu gagnes. Si tu perds, tu ne
          payes rien. Pas d&apos;abonnement mensuel, pas de frais de départ.
          Les alertes coûtent 29 $ US chaque fois qu&apos;une alerte
          t&apos;évite un litige. Et si tu veux filtrer les commandes
          douteuses avant l&apos;envoi, c&apos;est 0,10 $ US par commande
          vérifiée, les 1 000 premières gratuites.
        </p>
        <p className="text-lg text-zinc-300">
          Deux choses à savoir, honnêtement : les 15 $ de frais de litige
          de ta banque restent à toi, même si tu gagnes — Chargeflow ne
          peut pas te les rendre. Et Chargeflow ne peut pas te faire gagner
          à tout coup : c&apos;est la banque du client qui décide à la fin.
          Ce que l&apos;outil fait, c&apos;est te donner la meilleure
          réponse possible, à temps, avec les bonnes preuves.
        </p>
        <p className="text-lg text-zinc-300">
          Et pour les boutiques canadiennes : Chargeflow marche avec Shopify
          Payments au Canada. C&apos;est important parce que Shopify
          Protect — l&apos;outil de protection de Shopify lui-même — est
          réservé aux boutiques américaines. Au Canada, il faut passer par
          un outil comme Chargeflow.
        </p>
        <p className="text-lg text-zinc-300">
          {/* TODO : remplacer par le lien affilié Chargeflow (25 % de commission les 6 premiers mois, 30 % pour les agences/influenceurs — programme Partenaires : https://www.chargeflow.io/partners). */}
          <a
            href="https://www.chargeflow.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir Chargeflow →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien est un lien affilié : si tu t&apos;inscris, on touche une
          commission de 25 %, et ça ne te coûte pas plus cher. On te le
          montre parce que c&apos;est ce que les boutiques canadiennes
          utilisent pour vrai.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Dans les commentaires, le conseil qui revient le plus — et le plus
          voté du fil, avec 196 points — c&apos;est d&apos;aller en cour des
          petites créances, en incluant les frais de cour et les 15 $ de
          frais de litige dans ta réclamation. Un chargeback, ce n&apos;est
          pas une décision finale : tu peux poursuivre le client pour te
          faire payer.
        </p>
        <p className="text-lg text-zinc-300">
          L&apos;autre leçon du fil : le code de litige change tout. Un reçu
          signé répond à « le client dit ne pas avoir reçu sa commande ».
          Mais si la banque dit « le client dit ne pas avoir commandé », ton
          reçu signé ne sert presque à rien — il faut d&apos;autres preuves.
          Et pour ne pas revivre ça : passer par une vraie passerelle de
          paiement avec la vérification 3DS, vérifier l&apos;adresse,
          l&apos;adresse IP et l&apos;appareil du client, et prendre une
          photo de sa pièce d&apos;identité avec sa carte. Ou traiter le
          chargeback comme une carte refusée : facturer le client, puis
          envoyer la facture au recouvrement.
        </p>
        <p className="text-lg text-zinc-300">
          Et dans le deuxième fil, un commerçant raconte qu&apos;il a
          poursuivi pour un chargeback frauduleux : 3 ans de procédure, rien
          récupéré — le fraudeur ne pouvait pas payer. Il a fini par ne plus
          accepter Amex. Poursuivre, ça se fait. Mais ça ne garantit pas de
          revoir ton argent — c&apos;est pour ça qu&apos;il vaut mieux se
          protéger avant.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est d&apos;envoyer ta preuve de livraison
          sans regarder ce que la banque te demande vraiment. Si elle te
          demande « est-ce que c&apos;est le client qui a payé ? » et que tu
          réponds « voici la signature de livraison », tu perds — même si
          ta preuve est vraie. Lis le code de litige d&apos;abord, et
          réponds à LA question posée. Et l&apos;autre erreur, c&apos;est
          de répondre en retard : passé la date limite, c&apos;est fini,
          tu as perdu.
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
              href="/EMPIREBUSINESS/300-vs-8000-refaire-soi-meme"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par
              mois ? →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/quickbooks-plan-trop-cher"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              QuickBooks te coûte 110 $ par mois, la 6e personne te fait
              passer à 220 $ →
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
