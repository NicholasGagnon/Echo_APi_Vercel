/*
  INFO PAGE — EMPIRE BUSINESS (vague 5, post #14)
  Page : /EMPIREBUSINESS/invisible-chatgpt
  URL : https://echosai.ca/EMPIREBUSINESS/invisible-chatgpt
  Titre : Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas ton nom — voici comment te faire voir par les IA
  Preuves Reddit (lecture directe dans le navigateur par Carte, agent principal, 1er déc. 2026 au soir ;
  le sous-agent qui a construit le lot n'a pas pu relire Reddit — domaine bloqué pour browser.open dans sa session) :
  - Fil principal : r/smallbusiness, u/Snoo65691, 21 mars 2026, 1 vote, 53 commentaires —
    https://www.reddit.com/r/smallbusiness/comments/1rzmh96/has_anyone_else_noticed_their_business_is/
    Test de 50 commerces locaux sur ChatGPT, Gemini et Perplexity : seulement 6 apparaissent,
    44 (88 %) invisibles, dont des commerces bien classés sur Google qui dépensent des milliers
    de $/mois en Google Ads. Cadrage des commentaires : « You don't have a ranking problem.
    You have a selection problem. » Correctifs cités : schema/données structurées + fiche Google
    Business Profile complète et à jour ; mentions cohérentes sur plusieurs sources d'autorité ;
    60-90 jours pour apparaître dans ChatGPT ; Perplexity reprend les nouvelles citations plus vite.
    HONNÊTETÉ : l'auteur du fil fait la promotion de son propre outil SEEN AI / nowseen.ai
    (99 $/mois) — son outil n'est JAMAIS présenté comme la solution ici.
  - Fil compagnon : r/content_marketing, u/HoNam_, 16 avril 2026, 12 votes, 19 commentaires —
    https://www.reddit.com/r/content_marketing/comments/1smzffv/my_site_ranks_number_1_on_google_but_chatgpt/
    Site #1 sur plusieurs mots-clés à fort volume, zéro mention ChatGPT/Perplexity ; après
    restructuration de ses 20 meilleures pages, apparu dans Perplexity pour 4 requêtes en 3 semaines.
    HONNÊTETÉ : c'est un site web, pas un commerce local — l'article le dit.
  - Fil compagnon : r/localseo, u/sarah_svestka, 12 juin 2026, 10 votes, 49 commentaires —
    https://www.reddit.com/r/localseo/comments/1u4dp0m/how_do_i_get_my_local_business_to_show_up_when/
    Commerce familial de vitres d'auto en Illinois, 73 avis 5 étoiles, rarement montré par l'IA.
  Solution (vérifiée) : la méthode (schema + fiche Google Business complète + citations cohérentes
  dans les annuaires). Aucune affiliation — Otterly.AI a été retiré de l'article le 1er déc. 2026
  à la demande de Kelsie (« ça ne m'intéresse pas »).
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
    "Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas ton nom — voici comment te faire voir par les IA | EMPIRE BUSINESS",
  description:
    "Ton commerce est premier sur Google. Mais quand quelqu'un demande à ChatGPT où aller, ton nom n'apparaît jamais. Voici comment te faire voir par les IA.",
  openGraph: {
    title:
      "Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas ton nom — voici comment te faire voir par les IA",
    description:
      "Ton commerce est premier sur Google. Mais quand quelqu'un demande à ChatGPT où aller, ton nom n'apparaît jamais. Voici comment te faire voir par les IA.",
    url: "https://echosai.ca/EMPIREBUSINESS/invisible-chatgpt",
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
    title: "Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas ton nom — voici comment te faire voir par les IA",
    description: "Ton commerce est premier sur Google. Mais quand quelqu'un demande à ChatGPT où aller, ton nom n'apparaît jamais. Voici comment te faire voir par les IA.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function InvisibleChatgpt() {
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
            14. Invisible dans ChatGPT
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas
            ton nom — voici comment te faire voir par les IA
          </h1>
          <p className="text-lg text-zinc-200">
            Ton commerce est #1 sur Google. Mais quand quelqu&apos;un demande
            à ChatGPT où aller, ton nom n&apos;apparaît jamais. Voici comment
            te faire voir par les IA.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un petit commerçant a fait le test lui-même. Il a pris
          50 commerces locaux et il a demandé à ChatGPT, à Gemini et à
          Perplexity où aller. Résultat : seulement 6 commerces apparaissent.
          Les 44 autres — 88 % — sont invisibles. Et ce ne sont pas des
          commerces inconnus : plusieurs sont bien classés sur Google, et
          certains dépensent des milliers de dollars par mois en Google Ads.
          Être premier sur Google ne sert à rien quand le client demande à
          une IA.
        </p>
        <p className="text-lg text-zinc-300">
          Un deuxième cas, dans un autre fil, rend ça encore plus clair. Un
          site web est numéro 1 sur Google pour plusieurs mots-clés à fort
          volume — et ChatGPT et Perplexity ne le mentionnent jamais. Zéro
          fois. On va être honnêtes avec toi : c&apos;est un site web, pas
          un commerce local. Mais le problème est le même. Et un troisième
          fil raconte un commerce familial de vitres d&apos;auto en
          Illinois, avec 73 avis 5 étoiles, que les IA montrent presque
          jamais.
        </p>
        <p className="text-lg text-zinc-300">
          On va aussi être honnêtes sur une chose : l&apos;auteur du
          premier fil vend son propre outil de visibilité, SEEN AI. On ne
          te le présente pas comme la solution — on utilise ses chiffres et
          son test, pas son produit. Le problème, lui, est confirmé par les
          deux autres fils et par des dizaines de commentaires.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Le commentaire le plus juste du fil dit tout, en une phrase : «
          You don&apos;t have a ranking problem. You have a selection
          problem. » Tu n&apos;as pas un problème de classement. Tu as un
          problème de sélection. Google te classe. ChatGPT te choisit — ou
          pas.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Google te montre dans une liste de 10 résultats. ChatGPT, lui,
            répond avec 2 ou 3 noms — ceux qu&apos;il connaît, ceux qu&apos;il
            trouve dans ses sources de confiance. Si ton commerce n&apos;est
            pas dans ces sources-là, tu n&apos;existes pas pour lui.
          </li>
          <li>
            Les IA ne lisent pas ton site comme Google. Elles lisent ce que
            les autres disent de toi : ta fiche Google Business, les
            annuaires, les articles, les avis. Si ton nom, ton adresse et
            ton téléphone ne sont pas les mêmes partout, l&apos;IA ne sait
            pas que c&apos;est le même commerce.
          </li>
          <li>
            Ton site peut être parfait pour Google et invisible pour les IA
            : sans données structurées (le « schema » qui dit à une machine
            « voici mon commerce, voici mes heures, voici mes services »),
            l&apos;IA ne sait pas quoi faire de tes pages.
          </li>
          <li>
            Et ça ne se règle pas en une semaine : les commentaires parlent
            de 60 à 90 jours avant d&apos;apparaître dans ChatGPT.
            Perplexity, lui, reprend les nouvelles citations plus vite.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          La base — c&apos;est elle qui te rend visible.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Écris les 10 à 16 questions que tes clients posent à ChatGPT : «
            meilleur plombier à Laval », « où faire réparer mon pare-brise
            », « meilleur restaurant italien près de chez moi ». Ce sont ces
            questions-là que tu dois gagner.
          </li>
          <li>
            Mets ta fiche Google Business Profile à jour, pour vrai : heures
            exactes, services, photos récentes, et réponds à tes avis. C&apos;est
            la première source que les IA consultent.
          </li>
          <li>
            Ajoute les données structurées (schema LocalBusiness) sur ton
            site : ton nom, ton adresse, ton téléphone, tes heures, tes
            services — écrits de façon qu&apos;une machine les comprenne.
            Et vérifie que ton nom, ton adresse et ton téléphone sont
            écrits exactement pareil partout : annuaires, réseaux sociaux,
            articles.
          </li>
          <li>
            Vérifie toi-même : pose tes questions à ChatGPT, à Perplexity
            et à Gemini, et regarde si ton commerce apparaît — et quelles
            sources les IA citent. Refais le test toutes les 2 à 3 semaines :
            ChatGPT prend 60 à 90 jours à reprendre les nouvelles citations,
            Perplexity est plus vite.
          </li>
        </ol>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Le site numéro 1 sur Google qui n&apos;existait pas pour les IA
          a restructuré ses 20 meilleures pages — titres clairs, réponses
          directes aux questions, données structurées. Trois semaines plus
          tard, il apparaissait dans Perplexity pour 4 requêtes. Pas dans
          ChatGPT encore — Perplexity reprend les nouvelles citations plus
          vite, ChatGPT prend 60 à 90 jours.
        </p>
        <p className="text-lg text-zinc-300">
          L&apos;autre leçon des fils : les avis seuls ne suffisent pas.
          Le commerce de vitres d&apos;auto a 73 avis 5 étoiles et les IA
          le montrent presque jamais. Les avis aident, mais sans fiche
          complète, sans données structurées et sans mentions cohérentes
          ailleurs, l&apos;IA ne sait pas qui tu es.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de payer plus de Google Ads en pensant
          que ça va te rendre visible dans ChatGPT. Les commerces invisibles
          du test dépensaient déjà des milliers de dollars par mois en
          publicité Google — et les IA ne les voyaient pas plus. La
          publicité Google te rend visible sur Google. Pour les IA, il faut
          être cité dans les sources qu&apos;elles consultent. Et
          l&apos;autre erreur, c&apos;est d&apos;acheter l&apos;outil du
          premier vendeur venu sans remarquer qu&apos;il te vend son propre
          produit — regarde toujours qui parle, et pourquoi.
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
              href="/EMPIREBUSINESS/facture-ia-cursor"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Cursor t&apos;a facturé 2 799 $ malgré ta limite de 1 000 $,
              puis 2 244 $ une deuxième fois →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/windows-11-impression"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              La mise à jour de Windows 11 a tué ton imprimante →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/chargeback-preuve-livraison"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton client a reçu sa commande et la banque a repris tes
              2 400 $ →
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
