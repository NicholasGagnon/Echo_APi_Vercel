/*
  INFO PAGE — EMPIRE BUSINESS (vague 7, post #21)
  Page : /EMPIREBUSINESS/avis-google-2-avis-40-ans
  URL : https://echosai.ca/EMPIREBUSINESS/avis-google-2-avis-40-ans
  Titre : 2 avis Google après 40 ans d'entreprise — voici comment récolter des avis sans courir après tes clients
  Préparé par Carte le 4 déc. 2026.
  Preuves (lecture directe dans le navigateur par Carte, 1er déc. 2026 — reprise
  de la réserve, le sous-agent ne peut pas relire Reddit directement : reddit.com
  bloqué par politique, vérifié le 4 déc. 2026) :
  - Fil r/smallbusiness, u/cedaconcrete, 30 nov. 2026, 26 votes, 116 commentaires :
    usine de béton familiale, 4e génération, en activité depuis 1983, que du
    bouche-à-oreille — et seulement 2 avis Google après 40 ans. Personne n'avait
    jamais demandé d'avis à un client.
    https://www.reddit.com/r/smallbusiness/comments/1y98h3v/we_had_2_google_reviews_after_40_years_in/
  - Vérifications indépendantes (4 déc. 2026) :
    * NiceJob (nicejob.com/pricing, lu directement) : entreprise canadienne
      (London, Ontario), 2M+ avis récoltés, 50 000+ entreprises, essai gratuit
      14 jours sans carte de crédit, sans contrat, mise en place ~5 minutes,
      intégrations Jobber / QuickBooks / Square / Zapier. Les avis récoltés
      servent aussi à la visibilité dans la recherche IA (ChatGPT, Gemini) —
      affirmation du vendeur, présentée comme telle.
    * Prix NiceJob — CONFLIT à signaler : la réserve (lecture directe 1er-2 déc.)
      indique Starter 75 $ US/mois, Pro 125 $ US/mois ; plusieurs sources de
      novembre 2026 qui citent la page de tarifs du vendeur indiquent Starter
      95 $ US/mois, Pro 135 $ US/mois (hausse en novembre 2026). La page de
      tarifs lue le 4 déc. n'affiche plus les prix en clair (rendu JS).
      L'article retient 95 $ / 135 $ US et dit de vérifier le prix affiché au
      moment de s'inscrire.
    * Affiliation VÉRIFIÉE : programme affilié NiceJob via PartnerStack
      (market.partnerstack.com/page/nicejob) — 15 % de commission de départ,
      jusqu'à 25 % par paliers ; la personne référée obtient 50 % de rabais sur
      ses deux premiers mois ; cookie 90 jours. Le centre d'aide NiceJob
      (help.nicejob.com) parle aussi d'une prime de 150 $ par client resté
      payant 90 jours — deux chiffres officiels qui coexistent (piste
      parrainage 150 $ vs affiliation 15 %) ; à clarifier au moment de postuler.
      TODO : Kelsie doit postuler sur PartnerStack, puis remplacer le lien
      normal par le lien affilié.
    * Alternative gratuite : le lien d'avis Google (Google Business Profile)
      est gratuit — on peut l'imprimer sur les factures ou l'envoyer par texto.
      Alternative physique : carte NFC « tap to review » (prix non vérifié,
      nommé sans chiffre).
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
    "2 avis Google après 40 ans d'entreprise — voici comment récolter des avis sans courir après tes clients | EMPIRE BUSINESS",
  description:
    "Ton entreprise existe depuis 40 ans, tout le monde te connaît dans ton coin… et tu as 2 avis Google. Voici comment récolter des avis sans courir après tes clients.",
  openGraph: {
    title:
      "2 avis Google après 40 ans d'entreprise — voici comment récolter des avis sans courir après tes clients",
    description:
      "Ton entreprise existe depuis 40 ans, tout le monde te connaît dans ton coin… et tu as 2 avis Google. Voici comment récolter des avis sans courir après tes clients.",
    url: "https://echosai.ca/EMPIREBUSINESS/avis-google-2-avis-40-ans",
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
    title: "2 avis Google après 40 ans d'entreprise — voici comment récolter des avis sans courir après tes clients",
    description: "Ton entreprise existe depuis 40 ans, tout le monde te connaît dans ton coin… et tu as 2 avis Google. Voici comment récolter des avis sans courir après tes clients.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function AvisGoogle2Avis40Ans() {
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
            21. Avis Google — 40 ans, 2 avis
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            2 avis Google après 40 ans d&apos;entreprise — voici comment
            récolter des avis sans courir après tes clients
          </h1>
          <p className="text-lg text-zinc-200">
            Ton entreprise existe depuis 40 ans, tout le monde te connaît
            dans ton coin… et tu as 2 avis Google. Le client qui cherche
            sur son téléphone choisit ton concurrent, juste parce
            qu&apos;il a 200 avis. Voici comment récolter des avis sans
            courir après tes clients.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Une usine de béton familiale, 4e génération, en activité depuis
          1983. Que du bouche-à-oreille, des clients fidèles depuis des
          décennies. Et sur Google : 2 avis. En 40 ans. Personne
          n&apos;avait jamais demandé d&apos;avis à un client — pas une
          seule fois.
        </p>
        <p className="text-lg text-zinc-300">
          C&apos;est l&apos;histoire racontée le 30 novembre 2026 sur
          Reddit (r/smallbusiness) par le proprio lui-même — et les 116
          commentaires en dessous montrent qu&apos;il est loin
          d&apos;être seul : des garages, des restos, des salons, des
          plombiers, des entreprises qui tournent depuis 20, 30, 40 ans…
          et qui n&apos;existent presque pas sur Google.
        </p>
        <p className="text-lg text-zinc-300">
          Le problème, c&apos;est que le bouche-à-oreille ne se transfère
          pas tout seul sur Google. Le nouveau client, lui, ne demande
          plus à son voisin : il cherche « béton près de chez moi » sur
          son téléphone, et il choisit celui qui a 200 avis récents —
          même si l&apos;entreprise à 2 avis est meilleure et là depuis
          40 ans. Google classe les commerces locaux en bonne partie sur
          le nombre et la fraîcheur des avis. Une fiche avec 2 avis de
          2019, pour Google, ça a l&apos;air d&apos;un commerce fermé.
        </p>
        <p className="text-lg text-zinc-300">
          Et ça empire : les outils d&apos;IA comme ChatGPT et Gemini
          lisent aussi les avis pour recommander un commerce. Sans avis,
          tu es invisible deux fois — sur Google Maps et dans les
          réponses de l&apos;IA.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Ce n&apos;est pas que tes clients sont mécontents — c&apos;est
          que personne ne leur a demandé. Un client satisfait ne pense
          pas tout seul à aller laisser un avis : le travail est fini, il
          est passé à autre chose. Le moment où il est content, c&apos;est
          juste après le travail terminé — et ce moment passe en quelques
          minutes.
        </p>
        <p className="text-lg text-zinc-300">
          Pendant ce temps, ton concurrent qui a 200 avis n&apos;a pas 200
          fois plus de clients satisfaits que toi. Il a juste un système
          qui demande à chaque client, chaque fois. C&apos;est ça, la
          différence : pas la qualité du travail, la demande
          systématique.
        </p>
        <p className="text-lg text-zinc-300">
          Et plus tu attends, plus l&apos;écart grandit : chaque avis
          récent pousse ton concurrent un peu plus haut dans les
          résultats, et chaque mois sans avis te fait descendre un peu
          plus bas. Ce n&apos;est pas une question de publicité — c&apos;est
          une question de preuve visible.
        </p>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          La bonne nouvelle : tu n&apos;as pas besoin d&apos;un budget
          pub. Tu as besoin d&apos;une habitude — ou d&apos;un outil qui
          la prend à ta place.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie ce que Google montre de toi. Cherche ton entreprise
            sur Google Maps comme un client le ferait. Combien
            d&apos;avis ? Le plus récent date de quand ? C&apos;est
            exactement ce que tes futurs clients voient avant de
            t&apos;appeler — ou d&apos;appeler ton concurrent.
          </li>
          <li>
            Demande à chaque client, au bon moment — juste après le
            travail terminé, quand le client est content. Une phrase
            suffit : « Ça vous dérangerait de laisser un avis Google ? Ça
            nous aide beaucoup. » Et donne-lui le lien direct : Google te
            fournit gratuitement un lien d&apos;avis dans ton profil
            d&apos;entreprise (Google Business Profile). Tu peux
            l&apos;imprimer sur tes factures, le mettre sur ta carte
            d&apos;affaires, ou l&apos;envoyer par texto. Ça coûte 0 $ —
            c&apos;est juste une habitude à prendre.
          </li>
          <li>
            Si tu veux que ça se fasse tout seul : NiceJob. C&apos;est un
            outil canadien (London, Ontario) qui se branche à ce que tu
            utilises déjà — Jobber, QuickBooks, Square, ou Zapier — et qui
            envoie automatiquement une demande d&apos;avis par texto et
            par courriel après chaque job. Le client clique, laisse son
            avis, c&apos;est tout. Toi, tu n&apos;as rien à faire, et les
            avis s&apos;accumulent tout seuls. Essai gratuit de 14 jours,
            sans carte de crédit, sans contrat, mise en place d&apos;environ
            5 minutes selon NiceJob. Le plan de base coûte environ 95 $
            US par mois (plan Pro : 135 $ US par mois — les prix ont
            changé en novembre 2026, vérifie le tarif affiché au moment
            de t&apos;inscrire).
          </li>
          <li>
            Affiche tes avis sur ton site. NiceJob fournit des widgets et
            une page d&apos;avis à toi ; même sans outil, Google te laisse
            montrer tes avis. Un visiteur qui hésite entre toi et un
            concurrent, c&apos;est souvent les avis affichés sur ton site
            qui le décident.
          </li>
          <li>
            Réponds à chaque avis — surtout aux mauvais. Un avis négatif
            avec une bonne réponse vaut mieux que pas d&apos;avis du tout :
            ça montre que tu t&apos;en occupes. Et ne demande pas
            d&apos;avis seulement à tes clients contents : demande à tout
            le monde, sinon tes avis ne veulent plus rien dire.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          {/* TODO (affiliation) : Kelsie doit postuler au programme affilié NiceJob
              sur PartnerStack, puis remplacer le lien normal ci-dessous par le lien
              affilié. Programme vérifié le 4 déc. 2026 : 15 % de commission de
              départ, jusqu'à 25 % par paliers ; la personne référée obtient 50 %
              de rabais sur ses deux premiers mois. */}
          <a
            href="https://nicejob.com/pricing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir NiceJob (tarifs et essai gratuit de 14 jours) →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Pour l&apos;instant, ce lien n&apos;est pas un lien affilié : il
          mène directement à la page de tarifs de NiceJob. Le programme
          affilié existe (15 % de commission de départ, jusqu&apos;à 25 %
          par paliers) — le lien sera remplacé dès que Kelsie aura
          postulé.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Dans le fil, le correctif qui revient le plus souvent, c&apos;est
          le plus simple : demander. Les proprios qui ont commencé à
          demander un avis après chaque job — par texto, avec le lien
          direct — sont passés de quelques avis à des dizaines en
          quelques mois, sans dépenser un sou en publicité. L&apos;outil
          ne fait qu&apos;automatiser cette demande : NiceJob dit avoir
          aidé plus de 50 000 entreprises à récolter plus de 2 millions
          d&apos;avis.
        </p>
        <p className="text-lg text-zinc-300">
          Et ça marche aussi pour les petits budgets : le lien d&apos;avis
          Google est gratuit, une carte NFC « tap to review » posée sur
          le comptoir coûte quelques dollars, et un texto envoyé au bon
          moment ne coûte rien. Le point commun : le client n&apos;a
          jamais à chercher comment laisser un avis — on lui met le lien
          sous le nez au moment où il est content.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est d&apos;acheter de faux avis. Google
          les détecte et les retire — et peut suspendre ta fiche
          d&apos;entreprise. Un faux avis, ça coûte ta visibilité. La
          deuxième erreur, c&apos;est de ne demander des avis
          qu&apos;à tes clients contents : tes avis ne veulent plus rien
          dire, et un client qui tombe sur un mauvais avis non répondu
          part chez ton concurrent. Demande à tout le monde, réponds à
          tout le monde — c&apos;est ça qui construit la confiance.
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
              href="/EMPIREBUSINESS/microsoft-ia-reecrit-direct"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Microsoft veut breveter une IA qui réécrit les paroles en
              direct — même les vidéos en direct pourront mentir →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/godaddy-ssl-change-silencieux"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton site est hors ligne — et tu n&apos;as rien touché →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/wealthsimple-fin-recompenses"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Wealthsimple coupe tes intérêts de moitié et met fin à tes
              récompenses →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/shopify-3800-applis-retirees"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Shopify a retiré 3 800 applis en une nuit — la tienne peut
              disparaître sans que tu aies rien fait →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/invisible-chatgpt"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton commerce est #1 sur Google, mais ChatGPT ne connaît même
              pas ton nom →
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
