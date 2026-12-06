/*
  INFO PAGE — EMPIRE BUSINESS (vague 4, post #11)
  Page : /EMPIREBUSINESS/300-vs-8000-refaire-soi-meme
  URL : https://echosai.ca/EMPIREBUSINESS/300-vs-8000-refaire-soi-meme
  Titre : Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par mois — voici comment calculer le vrai prix avant d'annuler
  VÉRIFICATION AUTREMENT (Kelsie, 1er déc. 18:34 — l'auteur banni ne bloque pas) :
  le fil Reddit d'origine (r/SaaS, u/Aggravating-Form2319, « Customer cancelled
  after 18 months. Reason: "We built it ourselves." ») n'est plus ouvrable —
  l'auteur a été banni de Reddit, aucune URL vérifiable. Le fond est vérifié
  par d'autres sources directes, lues le 1er déc. 2026 :
  - Publication Facebook de nixCraft (3 déc. 2025, 1 080 mentions J'aime,
    153 commentaires) qui montre la capture du message Reddit : client à
    300 $/mois depuis 18 mois, annule, développeur ~8 000 $/mois, 3 mois,
    version pire, 281 votes, 203 commentaires.
    https://www.facebook.com/nixcraft/posts/pfbid02YwNFZUCVLFQWzkyySRjM5biJAKSWcArK1GK12ASbdtn6yiiDgj4n4MCmoAkDpVSZl
  - Deux autres partages indépendants avec les mêmes détails à l'identique
    (Elijah Otor, 30 nov. 2025 ; Md Ismail Sojal, 30 nov. 2025) + le titre
    exact cité dans ideafast.pro (« SaaS Problems on Reddit », 2026).
  - SaaSRise, « When Your Customers Build It Themselves » (lu directement) :
    3 histoires concrètes du même schéma — un gros client remplace le produit
    par sa propre intégration faite avec l'IA ; un client construit un remplacement
    à 35 $/mois ; un client de longue date prévoit annuler l'an prochain pour
    construire en interne. Et : des clients reviennent et payent 30 % de plus
    parce qu'ils n'arrivent pas au même résultat.
    https://www.saasrise.com/blog/when-your-customers-build-it-themselves
  - Soloop, « When customers vibe-code your SaaS » (lu directement) : tableau de
    preuves — Retool 35 %/78 %, un fondateur a vu plus d'une douzaine de clients
    annuler pour des versions faites maison ; des clients partis sont revenus
    2-3 mois plus tard. https://www.soloop.io/blog/customers-vibe-coding-your-saas
  - Rapport Retool 2026 « Build vs. Buy » (lu directement, 17 fév. 2026,
    sondage de 817) : 35 % ont déjà remplacé un outil, 78 % prévoient d'en
    construire. https://retool.com/newsroom/build-vs-buy-report-2026
  L'article dit honnêtement que le message d'origine n'est plus accessible.
  Solution (vérifiée) : le calcul en 3 chiffres, pas un achat — pas d'affiliation.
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
    "Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par mois — voici comment calculer le vrai prix avant d'annuler | EMPIRE BUSINESS",
  description:
    "Un client annule son outil à 300 $ par mois pour le refaire lui-même : 8 000 $ par mois, 3 mois de travail, et le résultat est pire. Voici comment calculer le vrai prix avant d'annuler un outil.",
  openGraph: {
    title:
      "Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par mois — voici comment calculer le vrai prix avant d'annuler",
    description:
      "Un client annule son outil à 300 $ par mois pour le refaire lui-même : 8 000 $ par mois, 3 mois de travail, et le résultat est pire. Voici comment calculer le vrai prix avant d'annuler un outil.",
    url: "https://echosai.ca/EMPIREBUSINESS/300-vs-8000-refaire-soi-meme",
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
    title: "Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par mois — voici comment calculer le vrai prix avant d'annuler",
    description: "Un client annule son outil à 300 $ par mois pour le refaire lui-même : 8 000 $ par mois, 3 mois de travail, et le résultat est pire. Voici comment calculer le vrai prix avant d'annuler un outil.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function RefaireSoiMeme300Vs8000() {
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
            11. Refaire soi-même
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Annuler un outil à 300 $ par mois pour le refaire à 8 000 $ par
            mois — voici comment calculer le vrai prix avant d&apos;annuler
          </h1>
          <p className="text-lg text-zinc-200">
            Tu payes 300 $ par mois pour un outil. Ton client trouve ça trop
            cher, il l&apos;annule, il embauche un développeur à 8 000 $ par
            mois pour le refaire. 3 mois plus tard, la copie est pire que
            l&apos;original. Voici comment calculer le vrai prix avant
            d&apos;annuler un outil.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Un fondateur de logiciel raconte : un de ses clients payait 300 $
          par mois depuis 18 mois. Un jour, le client annule. Sa raison, en
          anglais dans le texte : « We built it ourselves » — « On l&apos;a
          refait nous-mêmes. » Le client embauche un développeur à environ
          8 000 $ par mois, passe 3 mois à refaire l&apos;outil — et la copie
          est pire que l&apos;original. Maintenant, c&apos;est le client qui
          entretient son outil lui-même.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi : le message d&apos;origine, publié
          sur Reddit dans le groupe r/SaaS fin novembre 2025, n&apos;est plus
          accessible aujourd&apos;hui — l&apos;auteur a été banni de Reddit.
          Mais l&apos;histoire a été relayée à l&apos;identique par
          plusieurs sources indépendantes, dont une publication Facebook du 3
          décembre 2025 qui montre la capture du message : 281 votes, 203
          commentaires. Et surtout, ce n&apos;est pas un cas isolé.
        </p>
        <p className="text-lg text-zinc-300">
          Dans un article de SaaSRise, trois fondateurs racontent la même
          chose, chacun de leur côté : un fondateur a vu un de ses plus gros
          clients remplacer son produit par leur propre intégration, faite
          avec l&apos;intelligence artificielle, en deux ou trois semaines.
          Un autre a perdu un client qui a construit son propre remplacement
          à 35 $ par mois. Un troisième a un client de longue date, un petit
          commerçant, qui lui a dit qu&apos;il allait annuler l&apos;an
          prochain parce qu&apos;il construit sa propre version en interne.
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
            300 $ par mois, ça a l&apos;air cher quand tu regardes juste la
            facture. 8 000 $ par mois pour un développeur, ça a l&apos;air
            normal quand tu regardes juste le salaire.
          </li>
          <li>
            On oublie que l&apos;outil à 300 $ inclut déjà tout : les mises à
            jour, les corrections de bugs, le support quand ça casse, la
            sécurité. Quand tu le refais toi-même, tout ça devient ton
            problème.
          </li>
          <li>
            Construire, c&apos;est la partie facile et la plus le fun. Ce qui
            coûte cher, c&apos;est l&apos;entretien, mois après mois, pour
            toujours.
          </li>
          <li>
            Avec l&apos;IA qui écrit du code, refaire un outil a l&apos;air
            encore plus facile qu&apos;avant. Et c&apos;est vrai pour la
            première version. Pas pour les 5 prochaines années.
          </li>
          <li>
            Et il y a le contrôle : certains veulent posséder leur outil
            plutôt que le louer. C&apos;est une vraie raison — mais il faut
            savoir combien elle coûte.
          </li>
        </ul>
        <p className="text-lg text-zinc-300">
          Ce n&apos;est pas un cas isolé : selon le rapport 2026 de Retool
          (sondage de 817 personnes), 35 % des équipes ont déjà remplacé au
          moins un outil par une version faite maison, et 78 % prévoient
          en construire d&apos;autres en 2026. Et McKinsey, dans son rapport
          sur l&apos;IA en 2026, dit que 32 % des organisations ont renoncé à
          acheter au moins un logiciel parce qu&apos;elles pensaient pouvoir
          le construire en interne.
        </p>
      </section>

      {/* VOICI COMMENT FAIRE — LE CALCUL EN 2 MINUTES */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avant d&apos;annuler
        </h2>
        <p className="text-lg text-zinc-300">
          Avant d&apos;annuler un outil pour le refaire, fais ce calcul. Ça
          prend 2 minutes, et ça t&apos;évite de payer 8 000 $ par mois pour
          une copie pire que l&apos;original.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Écris ce que l&apos;outil fait pour toi, en une phrase. Pas 20
            fonctions — la ou les 2-3 choses dont tu te sers vraiment chaque
            semaine.
          </li>
          <li>
            Compte le prix de l&apos;outil par année. 300 $ par mois, ça
            fait 3 600 $ par année. C&apos;est ton chiffre de comparaison.
          </li>
          <li>
            Compte le prix de le refaire. Un développeur à environ 8 000 $
            par mois, pendant 3 mois juste pour construire, ça fait
            24 000 $. Et après les 3 mois, l&apos;outil n&apos;est pas
            fini : chaque bug, chaque mise à jour, chaque changement que tu
            veux, c&apos;est encore du temps de développeur — ou ton temps
            à toi.
          </li>
          <li>
            Compare les deux chiffres. 3 600 $ par année pour l&apos;outil,
            contre 24 000 $ juste pour construire la copie — sans compter
            l&apos;entretien. Si le calcul ne passe pas, garde
            l&apos;outil.
          </li>
          <li>
            Si tu veux quand même essayer de le refaire, commence par un
            petit bout — pas tout l&apos;outil d&apos;un coup. Si le petit
            bout te coûte déjà plus cher que l&apos;outil, tu as ta
            réponse.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Et si ta raison de refaire l&apos;outil, c&apos;est le contrôle —
          garder tes données chez toi, respecter une règle de ton industrie
          — alors vas-y les yeux ouverts : tu payes pour le contrôle, pas
          pour économiser. Le calcul te dit juste combien coûte ce
          contrôle.
        </p>
        <p className="text-lg text-zinc-300">
          Source des chiffres sur la tendance : rapport « Build vs. Buy »
          2026 de Retool —{" "}
          <a
            href="https://retool.com/newsroom/build-vs-buy-report-2026"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir le rapport Retool →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié. La solution ici, c&apos;est
          un calcul — pas un achat. On te montre le rapport parce que
          c&apos;est la source des chiffres.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Ce qui a marché pour vrai, d&apos;après les fondateurs qui ont vécu
          ça : beaucoup de clients reviennent. Un fondateur qui a vu ce
          manège plusieurs fois en 15 ans raconte que des clients partis
          construire en interne reviennent en disant qu&apos;ils vont payer
          30 % de plus, parce qu&apos;ils n&apos;arrivent pas au même
          résultat que l&apos;outil du vendeur. Un autre article raconte que
          des clients partis sont revenus 2 à 3 mois plus tard — le temps de
          découvrir que construire, c&apos;est facile, mais que faire vivre
          l&apos;outil, mois après mois, c&apos;est une autre histoire.
        </p>
        <p className="text-lg text-zinc-300">
          Et environ la moitié des entreprises qui essaient de construire en
          interne se rendent compte que ça ne vaut pas la peine. La leçon des
          fondateurs : construire, c&apos;est la partie facile. Ce qui coûte
          cher, c&apos;est l&apos;entretien — la sécurité, les intégrations,
          les améliorations chaque mois. Quelqu&apos;un doit s&apos;en
          occuper, pour toujours.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de comparer le prix de l&apos;outil avec
          zéro — comme si le refaire ne coûtait rien. Le refaire coûte un
          salaire de développeur, pendant des mois, et ensuite l&apos;entretien
          pour toujours. La première version, c&apos;est 10 % du travail.
          Les 90 % qui restent, c&apos;est de la faire vivre.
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
              href="/EMPIREBUSINESS/quickbooks-plan-trop-cher"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              QuickBooks te coûte 110 $ par mois, la 6e personne te fait
              passer à 220 $ →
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
