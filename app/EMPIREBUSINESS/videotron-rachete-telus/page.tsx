/*
  INFO PAGE — EMPIRE BUSINESS (huitième vague, post #24)
  Page : /EMPIREBUSINESS/videotron-rachete-telus
  URL : https://echosai.ca/EMPIREBUSINESS/videotron-rachete-telus
  Titre : Vidéotron veut racheter Telus pour 31 milliards $ — voici comment protéger ta facture de cellulaire
  Préparé par Carte le 5 déc. 2026.
  Preuves (recherche directe, 5 déc. 2026 — pas de fil Reddit source pour ce
  sujet, c'est une nouvelle d'actualité vérifiée sur plusieurs sources) :
  - Québecor (Vidéotron) a rendu publique le 16 nov. 2026 une proposition
    non sollicitée et non contraignante pour acheter Telus : 6,35 $ en argent
    + 0,17 action Québecor catégorie B par action Telus, environ 19,45 $
    par action, prime d'environ 60 % sur le cours de clôture du 13 nov.
    (12,14 $) ; environ 31 milliards $ en actions, environ 60,6 milliards $
    en valeur d'entreprise avec la dette nette de Telus (~29,6 milliards $).
    Première approche le 26 juin 2026, proposition bonifiée le 9 nov. 2026.
    Sources : Lexpert, La Presse canadienne / CTV, Bloomberg (reprises le
    16-17 nov. 2026).
  - Telus a formé un comité spécial d'administrateurs indépendants pour
    étudier la proposition ; aucune décision prise. Approbations nécessaires :
    Bureau de la concurrence, CRTC, Innovation, Sciences et Développement
    économique Canada (transferts de licences de spectre), ministre de
    l'Industrie. Rien n'est signé : l'offre est non contraignante et
    conditionnelle. ⚠️ Présenter comme une PROPOSITION, pas comme un rachat
    conclu.
  - Si le deal passe : 4 fournisseurs nationaux deviendraient 3 (Rogers,
    Bell, Québecor-Telus, environ 15 millions d'abonnés mobiles). Ottawa
    avait forcé la création d'un 4e joueur — Freedom Mobile, acheté par
    Québecor en 2023 lors du rachat de Shaw par Rogers — justement pour
    faire baisser les prix. Les prix du sans-fil ont baissé de 35,4 %
    d'avril 2023 à avril 2026 (Statistique Canada, cité par Québecor).
    Québecor promet de garder les marques Telus et le siège social de
    Vancouver, et dit que le deal ne dépend pas de hausses de prix.
  - Vérifications indépendantes (5 déc. 2026) :
    * Fizz (marque à bas prix de Vidéotron, Québec/Ontario/Manitoba/
      Alberta/C.-B.) : forfaits dès environ 34 $ pour 100 Go (promo
      Cyberlundi 2026) ; programme de parrainage : environ 25 $ de crédit
      sur le 2e paiement, non rétroactif — il faut entrer le code AVANT
      de s'abonner.
    * Public Mobile (marque prépayée de Telus, partout au Canada) :
      35 $ pour 100 Go ; parrainage : 10 $ de crédit, 4 à 8 semaines
      après l'activation.
    * Freedom Mobile : crédit de 25 $ par parrainage, plan de 25 $/mois
      minimum, compte actif 30 jours.
    * Changer de fournisseur prend environ une heure (eSIM ou carte SIM
      + portabilité du numéro, tu gardes ton numéro).
  Affiliations : AUCUNE — Fizz, Public Mobile et Freedom Mobile n'ont que
  des programmes de parrainage entre clients (crédits sur la facture), pas
  de programme affilié ouvert pour les blogueurs. Les liens sont des liens
  normaux. Les montants de parrainage sont à titre indicatif (ils varient
  par province et par promotion).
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
    "Vidéotron veut racheter Telus pour 31 milliards $ — voici comment protéger ta facture de cellulaire | EMPIRE BUSINESS",
  description:
    "Québecor propose 31 milliards $ pour acheter Telus. Si le deal passe, on passe de 4 à 3 gros fournisseurs — et c'est ta facture de cellulaire qui risque de monter. Voici quoi faire, avant que ça arrive.",
  openGraph: {
    title:
      "Vidéotron veut racheter Telus pour 31 milliards $ — voici comment protéger ta facture de cellulaire",
    description:
      "Québecor propose 31 milliards $ pour acheter Telus. Si le deal passe, on passe de 4 à 3 gros fournisseurs — et c'est ta facture de cellulaire qui risque de monter. Voici quoi faire, avant que ça arrive.",
    url: "https://echosai.ca/EMPIREBUSINESS/videotron-rachete-telus",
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
    title: "Vidéotron veut racheter Telus pour 31 milliards $ — voici comment protéger ta facture de cellulaire",
    description: "Québecor propose 31 milliards $ pour acheter Telus. Si le deal passe, on passe de 4 à 3 gros fournisseurs — et c'est ta facture de cellulaire qui risque de monter. Voici quoi faire, avant que ça arrive.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function VideotronRacheteTelus() {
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
            24. Vidéotron — Telus
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Vidéotron veut racheter Telus pour 31 milliards $ — voici
            comment protéger ta facture de cellulaire
          </h1>
          <p className="text-lg text-zinc-200">
            Québecor a proposé 31 milliards $ pour acheter Telus. Rien
            n&apos;est signé — mais si le deal passe, on passe de 4 à 3
            gros fournisseurs. Voici quoi faire pour ta facture, avant que
            les prix bougent.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Le 16 novembre 2026, Québecor — la maison mère de Vidéotron —
          a rendu publique une offre pour acheter Telus : 6,35 $ en
          argent plus 0,17 action Québecor par action Telus, environ
          19,45 $ par action, soit une prime d&apos;environ 60 % et un
          total d&apos;environ 31 milliards $. C&apos;est une proposition
          non sollicitée et non contraignante : Telus a formé un comité
          spécial pour l&apos;étudier, mais rien n&apos;est décidé, et
          rien n&apos;est signé.
        </p>
        <p className="text-lg text-zinc-300">
          Si le deal passe, le Canada passerait de 4 à 3 grands
          fournisseurs de cellulaire : Rogers, Bell, et le nouveau
          Québecor-Telus, avec environ 15 millions d&apos;abonnés
          mobiles. Et c&apos;est là que ça te concerne : Ottawa avait
          forcé la création d&apos;un 4e joueur — Freedom Mobile, acheté
          par Québecor en 2023 — justement pour faire baisser les prix.
          Ça a marché : les prix du sans-fil ont baissé de 35,4 %
          d&apos;avril 2023 à avril 2026, selon Statistique Canada.
          Moins de concurrence, historiquement, ça veut dire des prix
          qui remontent.
        </p>
        <p className="text-lg text-zinc-300">
          Québecor promet de garder les marques Telus et le siège social
          de Vancouver, et dit que le deal ne dépend pas de hausses de
          prix. Telus, de son côté, dit que l&apos;offre ne compense pas
          assez les risques — la dette de presque 30 milliards $ qui
          viendrait avec, et la gouvernance. Entre les deux, une chose
          est sûre : ta facture de cellulaire, elle, ne va pas se
          protéger toute seule.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Le marché du cellulaire au Canada est un des plus concentrés
          au monde : trois gros joueurs se partagent presque tout. Quand
          Rogers a racheté Shaw en 2023, Ottawa avait exigé que Freedom
          Mobile soit vendu à Québecor pour garder un 4e joueur — et les
          prix ont baissé depuis. Aujourd&apos;hui, Québecor veut
          racheter Telus, le plus gros des trois en nombre
          d&apos;abonnés à l&apos;ouest, pour devenir le plus gros
          joueur du pays d&apos;un coup.
        </p>
        <p className="text-lg text-zinc-300">
          Pour que le deal passe, il faudra l&apos;aval du Bureau de la
          concurrence, du CRTC et du ministre de l&apos;Industrie — et ça
          prendra des mois. Le deal peut aussi être bloqué, ou modifié.
          Pendant ce temps, ton forfait, ton prix et ton contrat ne
          changent pas : rien ne bouge tant que la transaction
          n&apos;est pas approuvée. Mais attendre sans rien faire,
          c&apos;est laisser les prix monter plus tard sans avoir
          préparé ta porte de sortie.
        </p>
        <p className="text-lg text-zinc-300">
          Et le vrai piège, c&apos;est l&apos;habitude : la plupart des
          gens paient leur forfait depuis des années sans jamais le
          comparer. Les marques à bas prix — Fizz, Public Mobile,
          Freedom — vendent le même réseau, souvent pour 20 à 30 $ de
          moins par mois. Sur un an, c&apos;est 240 à 360 $ qui restent
          dans tes poches.
        </p>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          Protéger ta facture, ça prend environ une heure. Voici comment
          faire, étape par étape.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Ne change rien dans la panique. Tant que le deal n&apos;est
            pas approuvé — et il ne l&apos;est pas — ton forfait, ton
            prix et ton contrat restent exactement les mêmes. Personne ne
            va augmenter ta facture demain matin. Respire.
          </li>
          <li>
            Vérifie ce que tu paies vraiment. Regarde ta dernière
            facture : combien de Go par mois, combien ça te coûte, et
            est-ce que tu utilises vraiment tout ça ? La plupart des gens
            paient pour 100 Go et en utilisent 15. Note tes deux chiffres
            : ton prix, et tes Go utilisés.
          </li>
          <li>
            Compare avec les marques à bas prix — c&apos;est le même
            réseau, moins cher. Fizz (la marque à bas prix de Vidéotron,
            au Québec et en Ontario entre autres) offrait 100 Go à
            environ 34 $ ; Public Mobile (la marque prépayée de Telus,
            partout au Canada) offrait 100 Go à 35 $ ; Freedom Mobile a
            aussi des forfaits à bas prix. Changer de fournisseur prend
            environ une heure : eSIM ou carte SIM, portabilité du numéro
            — tu gardes ton numéro de téléphone.
          </li>
          <li>
            Prends le crédit de parrainage AVANT de t&apos;abonner. Fizz
            donne environ 25 $ de crédit (sur ton 2e paiement), Public
            Mobile 10 $ (4 à 8 semaines après l&apos;activation), Freedom
            Mobile 25 $ de crédit de service. Demande le code à un ami
            qui est déjà client avant de commander — chez Fizz, un code
            oublié ne peut jamais être ajouté après coup.
          </li>
          <li>
            Surveille la suite, sans t&apos;abonner aux nouvelles en
            continu. Le Bureau de la concurrence et le CRTC doivent se
            prononcer — ça prendra des mois. Si le deal est bloqué, rien
            ne change. Si ça passe, tu as déjà ton forfait à bas prix, et
            tu n&apos;auras pas à magasiner dans l&apos;urgence.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          <a
            href="https://fizz.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Fizz — forfaits à bas prix (marque de Vidéotron) →
          </a>
          <br />
          <a
            href="https://www.publicmobile.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Public Mobile — forfaits prépayés à bas prix (marque de Telus)
            →
          </a>
          <br />
          <a
            href="https://www.freedommobile.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Freedom Mobile — le 4e joueur →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ces liens ne sont pas des liens affiliés : Fizz, Public Mobile
          et Freedom Mobile n&apos;ont que des programmes de parrainage
          entre clients, pas de programme affilié ouvert. Ce sont des
          liens directs vers les sites officiels. Les montants de
          parrainage sont à titre indicatif — ils varient par province et
          par promotion.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Ce qui marche, c&apos;est de comparer et de changer pour une
          marque à bas prix avant que les prix bougent : même réseau,
          facture plus petite, et tu gardes ton numéro. Fizz et Public
          Mobile tournent sur les réseaux de Vidéotron et de Telus — tu
          ne changes pas de couverture, tu changes juste de facture.
        </p>
        <p className="text-lg text-zinc-300">
          Et le crédit de parrainage, c&apos;est de l&apos;argent gratuit
          si tu le prends au bon moment : environ 25 $ chez Fizz, 10 $
          chez Public Mobile, 25 $ chez Freedom — à condition de demander
          le code avant de t&apos;abonner. Après, c&apos;est trop tard.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de signer un nouveau contrat longue
          durée au gros prix juste avant que le marché bouge — ou de
          croire que ton prix actuel est garanti pour toujours parce que
          « ça n&apos;a jamais augmenté ». La deuxième erreur, c&apos;est
          d&apos;attendre que les prix montent pour commencer à comparer
          : quand tout le monde magasine en même temps, les bonnes
          promos sont parties. Et ne change pas de fournisseur sans
          vérifier la couverture où tu vis : Fizz ne vend pas partout
          (Québec, Ontario, Manitoba, Alberta, Colombie-Britannique),
          alors que Public Mobile couvre tout le Canada.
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
              href="/EMPIREBUSINESS/wealthsimple-fin-recompenses"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Wealthsimple coupe tes intérêts de moitié et met fin à tes
              récompenses →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/bmo-frais-compte"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              BMO te charge 16,95 $ par mois... et 4,50 $ de plus pour
              envoyer ton propre argent →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/abonnements-payes-dans-le-vide"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu payes dans le vide pour des abonnements que tu
              n&apos;utilises plus →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/quickbooks-plan-trop-cher"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              QuickBooks : tu payes le plan Plus pour une fonction que tu
              n&apos;utilises jamais →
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
