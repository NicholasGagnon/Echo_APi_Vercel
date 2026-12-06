/*
  INFO PAGE — EMPIRE BUSINESS (vague 5, post #15)
  Page : /EMPIREBUSINESS/facture-ia-cursor
  URL : https://echosai.ca/EMPIREBUSINESS/facture-ia-cursor
  Titre : Cursor t'a facturé 2 799 $ malgré ta limite de 1 000 $, puis 2 244 $ une deuxième fois — voici comment ne plus jamais te faire avoir
  Preuve Reddit (lecture directe dans le navigateur par Carte, agent principal, 1er déc. 2026 au soir ;
  le sous-agent qui a construit le lot n'a pas pu relire Reddit — domaine bloqué pour browser.open dans sa session) :
  - Fil : r/cursor, u/oliviajumba, 28 août 2026, 52 votes, 27 commentaires —
    https://www.reddit.com/r/cursor/comments/1w0lz3g/cursor_credited_a_1799_overage_with_we_will_eat/
    Cursor Ultra, on-demand activé, limite dure 1 000 $ : utilisation 2 799,15 $, Cursor crédite
    le dépassement de 1 799 $ (« We will eat this cost for you ») sur la facture ; l'auteur monte
    la limite à 3 000 $ pour continuer, et la même utilisation est facturée UNE DEUXIÈME FOIS —
    deuxième facture 2 244,03 $, mêmes modèles, mêmes appels, mêmes tokens.
  - Correctifs cités : ne jamais activer le on-demand dans Cursor (la limite n'est pas appliquée
    en temps réel — un commentaire détaillé parle de « Kafka-esque nightmare ») ; facturer via
    OpenRouter en API personnalisée quand l'abonnement est épuisé, ou passer par une passerelle
    locale avec tableau de bord des dépenses et router le travail simple vers des modèles moins
    chers ; en cas de litige, le décrire comme un bug de réconciliation, pas un litige (le crédit
    n'a touché que la facture, pas l'historique d'utilisation — d'où la double facturation quand
    on monte le plafond). Plusieurs commentateurs ont annulé Cursor à cause de la facturation.
  - cursor.com/pricing n'a pas pu être utilisé (la page récupérée montrait du contenu sans rapport,
    « Pricing | Grok » — erreur de crawl) ; l'article ne cite aucun prix d'abonnement Cursor.
  Solution (vérifiée) : la méthode — désactiver le on-demand, plafonner pour vrai, router via
  OpenRouter en API personnalisée quand l'abonnement est épuisé.
  Affiliation : AUCUNE — OpenRouter n'a PAS de programme d'affiliation public, vérifié :
  openrouter.ai/affiliates répond 404 (vérification directe le 2 déc. 2026) et plusieurs sources
  indépendantes le confirment. Le lien OpenRouter dans l'article est un lien normal, pas affilié.
  Il n'y a aucun lien affilié inventé dans cet article.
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
    "Cursor t'a facturé 2 799 $ malgré ta limite de 1 000 $, puis 2 244 $ une deuxième fois — voici comment ne plus jamais te faire avoir | EMPIRE BUSINESS",
  description:
    "Tu as mis une limite de 1 000 $ sur ton outil IA. Il t'a facturé 2 799 $. Il t'a remboursé 1 799 $... puis il t'a facturé 2 244 $ une deuxième fois, pour la même utilisation. Voici comment ne plus jamais te faire avoir.",
  openGraph: {
    title:
      "Cursor t'a facturé 2 799 $ malgré ta limite de 1 000 $, puis 2 244 $ une deuxième fois — voici comment ne plus jamais te faire avoir",
    description:
      "Tu as mis une limite de 1 000 $ sur ton outil IA. Il t'a facturé 2 799 $. Il t'a remboursé 1 799 $... puis il t'a facturé 2 244 $ une deuxième fois, pour la même utilisation. Voici comment ne plus jamais te faire avoir.",
    url: "https://echosai.ca/EMPIREBUSINESS/facture-ia-cursor",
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
    title: "Cursor t'a facturé 2 799 $ malgré ta limite de 1 000 $, puis 2 244 $ une deuxième fois — voici comment ne plus jamais te faire avoir",
    description: "Tu as mis une limite de 1 000 $ sur ton outil IA. Il t'a facturé 2 799 $. Il t'a remboursé 1 799 $... puis il t'a facturé 2 244 $ une deuxième fois, pour la même utilisation. Voici comment ne plus jamais te faire avoir.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function FactureIaCursor() {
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
            15. Facture IA
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Cursor t&apos;a facturé 2 799 $ malgré ta limite de 1 000 $, puis
            2 244 $ une deuxième fois — voici comment ne plus jamais te faire
            avoir
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as mis une limite de 1 000 $ sur ton outil IA. Il t&apos;a
            facturé 2 799 $. Il t&apos;a remboursé 1 799 $... puis il t&apos;a
            facturé 2 244 $ une deuxième fois, pour la même utilisation. Voici
            comment ne plus jamais te faire avoir.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, une utilisatrice de Cursor raconte ce qui vient de lui
          arriver. Elle a le plan Ultra, avec l&apos;option on-demand
          activée — l&apos;option qui te laisse dépasser ton abonnement et
          payer à l&apos;utilisation. Elle avait mis une limite dure de
          1 000 $. Résultat : son utilisation a monté à 2 799,15 $. Cursor a
          crédité le dépassement de 1 799 $ sur sa facture, en lui disant «
          We will eat this cost for you » — on prend ce coût à notre charge.
        </p>
        <p className="text-lg text-zinc-300">
          Elle a monté sa limite à 3 000 $ pour continuer à travailler. Et
          là, la même utilisation a été facturée UNE DEUXIÈME FOIS : une
          deuxième facture de 2 244,03 $ — mêmes modèles, mêmes appels,
          mêmes tokens. Elle a payé deux fois pour la même chose. Le fil a
          réuni 52 votes et 27 commentaires, et plusieurs personnes disent
          avoir annulé Cursor à cause de la facturation.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi : on ne peut pas vérifier ses
          factures une par une. Mais le mécanisme qu&apos;elle décrit est
          confirmé par les commentaires : la limite n&apos;est pas appliquée
          en temps réel, et le crédit ne touche que la facture, pas
          l&apos;historique d&apos;utilisation. C&apos;est pour ça que la
          même utilisation peut être facturée deux fois.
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
            Ta « limite dure » n&apos;est pas un mur. L&apos;option
            on-demand laisse l&apos;utilisation continuer pendant que le
            système compte — la limite n&apos;est pas appliquée en temps
            réel. Un commentaire détaillé du fil appelle ça un « Kafka-esque
            nightmare » : un cauchemar kafkaïen, où tu fais tout comme il
            faut et tu es facturé quand même.
          </li>
          <li>
            Quand Cursor te crédite un dépassement, le crédit touche
            seulement la facture — pas l&apos;historique d&apos;utilisation.
            Ton utilisation reste à 2 799 $ dans le système. Si tu montes
            ton plafond après, le système re-facture la même utilisation,
            parce que pour lui, elle n&apos;a jamais été payée.
          </li>
          <li>
            Et tu ne le vois pas venir : les montants montent vite quand
            l&apos;outil enchaîne les appels aux gros modèles, et il
            n&apos;y a pas de vrai compteur en temps réel qui t&apos;arrête
            à ta limite.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          Trois réflexes, dans l&apos;ordre. Le premier prend 2 minutes et
          il t&apos;évite toute la mésaventure.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Désactive le on-demand dans Cursor — pour toujours. C&apos;est
            le réglage qui a causé tout le problème. Travaille dans ton
            abonnement, et quand il est épuisé, arrête — ne laisse pas
            l&apos;outil continuer à crédit.
          </li>
          <li>
            Plafonne pour vrai : regarde ton tableau de bord
            d&apos;utilisation chaque jour quand tu travailles fort, et
            mets-toi une alerte à toi — pas celle de l&apos;outil. Si tu
            approches de ta limite, change de modèle pour les tâches
            simples : les petits modèles coûtent une fraction du prix des
            gros.
          </li>
          <li>
            Quand ton abonnement est épuisé, passe par OpenRouter en API
            personnalisée : tu branches OpenRouter dans Cursor à la place
            de la facturation Cursor, tu utilises les mêmes modèles
            (Claude, GPT et les autres), et tu paies à l&apos;utilisation
            avec des crédits que tu recharges d&apos;avance — 5 ou 10 $ à
            la fois. Quand les crédits sont épuisés, ça s&apos;arrête. Pas
            de facture surprise à la fin du mois. Ou passe par une
            passerelle locale avec un tableau de bord des dépenses, qui te
            montre ce que tu dépenses en temps réel.
          </li>
          <li>
            Et si ça t&apos;est déjà arrivé : ne décris pas ça comme un
            litige. Décris-le comme un bug de réconciliation — le crédit
            n&apos;a pas touché ton historique d&apos;utilisation, et
            c&apos;est pour ça que la même utilisation a été facturée deux
            fois. C&apos;est le mot qui décrit le vrai problème, et
            c&apos;est celui qui peut débloquer un remboursement.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Combien ça coûte ? OpenRouter, c&apos;est du paiement à
          l&apos;utilisation : tu recharges 5 ou 10 $ de crédits
          d&apos;avance, et tu ne payes que ce que tu consommes. Et on va
          être clairs : OpenRouter n&apos;a pas de programme
          d&apos;affiliation public — on l&apos;a vérifié, leur page
          d&apos;affiliation n&apos;existe même pas. Il n&apos;y a donc
          aucun lien affilié dans cet article, juste le lien normal vers
          l&apos;outil.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://openrouter.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir OpenRouter →
          </a>
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Dans les commentaires, la solution qui revient le plus, c&apos;est
          de facturer via OpenRouter en API personnalisée quand
          l&apos;abonnement Cursor est épuisé — tu gardes les mêmes modèles,
          mais c&apos;est toi qui tiens le compteur, avec des crédits
          prépayés. L&apos;autre solution citée, c&apos;est une passerelle
          locale avec un tableau de bord des dépenses, qui te montre ce que
          tu dépenses en temps réel et qui route le travail simple vers des
          modèles moins chers.
        </p>
        <p className="text-lg text-zinc-300">
          Et la solution la plus radicale, plusieurs l&apos;ont prise :
          annuler Cursor. Quand un outil te facture deux fois la même
          utilisation, la confiance est brisée — et il y a d&apos;autres
          outils qui font la même chose.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de croire que ta limite te protège.
          Une limite qui n&apos;est pas appliquée en temps réel, ce
          n&apos;est pas une limite — c&apos;est un chiffre sur une page.
          Et la deuxième erreur, c&apos;est de monter ton plafond juste
          après un crédit, sans savoir que le crédit n&apos;a pas effacé
          ton historique : tu viens de donner au système la permission de
          te facturer deux fois la même utilisation. Désactive le on-demand
          d&apos;abord. Le reste, après.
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
              href="/EMPIREBUSINESS/invisible-chatgpt"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton commerce est #1 sur Google, mais ChatGPT ne connaît même
              pas ton nom →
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
              href="/EMPIREBUSINESS/quickbooks-plan-trop-cher"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              QuickBooks te coûte 110 $ par mois, la 6e personne te fait
              passer à 220 $ →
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
