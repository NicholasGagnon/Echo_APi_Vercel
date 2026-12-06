/*
  INFO PAGE — EMPIRE BUSINESS (pour Gemini)
  Page : /EMPIREBUSINESS/associe-vendre-sa-part
  URL : https://echosai.ca/EMPIREBUSINESS/associe-vendre-sa-part
  Titre : Ton associé veut vendre sa part et tu n'as pas l'argent pour la racheter — voici comment ne pas te faire avoir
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
    "Ton associé veut vendre sa part et tu n'as pas l'argent pour la racheter — voici comment ne pas te faire avoir | EMPIRE BUSINESS",
  description:
    "Ton associé veut partir et te vendre sa moitié au prix qu'il a trouvé sur Google. Voici comment faire évaluer ton entreprise pour vrai, payer en plusieurs fois, et mettre ça par écrit.",
  openGraph: {
    title:
      "Ton associé veut vendre sa part et tu n'as pas l'argent pour la racheter — voici comment ne pas te faire avoir",
    description:
      "Ton associé veut partir et te vendre sa moitié au prix qu'il a trouvé sur Google. Voici comment faire évaluer ton entreprise pour vrai, payer en plusieurs fois, et mettre ça par écrit.",
    url: "https://echosai.ca/EMPIREBUSINESS/associe-vendre-sa-part",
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
    title: "Ton associé veut vendre sa part et tu n'as pas l'argent pour la racheter — voici comment ne pas te faire avoir",
    description: "Ton associé veut partir et te vendre sa moitié au prix qu'il a trouvé sur Google. Voici comment faire évaluer ton entreprise pour vrai, payer en plusieurs fois, et mettre ça par écrit.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function AssocieVendreSaPart() {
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
            7. Associé
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton associé veut vendre sa part et tu n&apos;as pas l&apos;argent
            pour la racheter — voici comment ne pas te faire avoir
          </h1>
          <p className="text-lg text-zinc-200">
            Tu as une entreprise à deux ? Ton associé veut partir et te vendre
            sa moitié — au prix qu&apos;il a trouvé sur Google. Et toi, tu
            n&apos;as pas l&apos;argent. Voici comment ne pas te faire avoir.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un proprio de torréfacteur raconte son histoire : lui et
          son meilleur ami ont parti une entreprise 50/50, il y a trois ans,
          sur une poignée de main. Aucune entente écrite. Aujourd&apos;hui,
          son associé déménage de l&apos;autre côté du pays pour le travail
          de sa femme — et il veut se faire racheter sa moitié, au prix
          optimiste qu&apos;il a trouvé sur Google.
        </p>
        <p className="text-lg text-zinc-300">
          Le problème, c&apos;est que le proprio n&apos;a pas l&apos;argent.
          L&apos;entreprise est rentable, oui — mais chaque dollar repart en
          équipement et en grains de café, alors son compte de banque
          personnel est pratiquement vide. Il le dit comme ça : « The business
          is profitable, sure, but every dime goes back into equipment and
          green beans, so my personal bank account is basically empty. »
        </p>
        <p className="text-lg text-zinc-300">
          Alors il se demande : est-ce que je prends un prêt à taux élevé
          pour le payer d&apos;un coup, ou est-ce que j&apos;essaie de
          négocier un paiement sur plusieurs années ? C&apos;est la question
          que 367 personnes ont commentée — parce que beaucoup
          d&apos;entreprises à deux vivent exactement la même chose.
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
            Au départ, tout va bien : on se fait confiance, on serre la main,
            on n&apos;écrit rien. Et trois ans plus tard, quelqu&apos;un veut
            partir.
          </li>
          <li>
            La valeur d&apos;une entreprise, ce n&apos;est pas un chiffre
            trouvé sur Google : ça dépend des profits, de
            l&apos;équipement, des dettes et des clients.
          </li>
          <li>
            L&apos;argent de l&apos;entreprise n&apos;est pas ton argent : si
            tout repart dans l&apos;entreprise, ton compte personnel est vide
            au moment où il faut racheter.
          </li>
          <li>
            Sans entente écrite, c&apos;est la parole de l&apos;un contre
            celle de l&apos;autre — et ça finit en chicane, ou en procès.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE, AVEC LAWDEPOT */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire, avec LawDepot
        </h2>
        <p className="text-lg text-zinc-300">
          Tu n&apos;as pas besoin d&apos;un prêt à taux élevé pour payer
          d&apos;un coup. Il y a une façon de faire ça proprement, en trois
          temps : connaître la vraie valeur, payer en plusieurs fois, et tout
          mettre par écrit.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Fais évaluer l&apos;entreprise par quelqu&apos;un
            d&apos;indépendant. Un évaluateur agréé — un CBV, pour Chartered
            Business Valuator — te donne la vraie valeur, pas le prix Google.
            Ça coûte de 2 000 $ à 9 000 $ et plus, selon le rapport — cher,
            mais ça tranche la chicane sur le prix. Pour trouver un
            évaluateur, l&apos;annuaire du CBV Institute est gratuit.
          </li>
          <li>
            Propose un paiement en plusieurs fois — le billet de vendeur. En
            mots simples : ton associé te prête une partie du prix, et tu le
            rembourses avec intérêt, habituellement sur 3 à 5 ans, souvent
            avec les paiements reportés la première année. C&apos;est ce
            qu&apos;on appelle le financement vendeur, et la BDC — la Banque
            de développement du Canada — explique que les banques voient ça
            d&apos;un bon œil : ça aide même à obtenir un prêt bancaire.
          </li>
          <li>
            Mets tout par écrit avec une entente entre actionnaires.
            C&apos;est le papier qui dit qui possède quoi, comment on calcule
            le prix, et comment se fait le rachat. Sans ce papier, tu
            n&apos;as que ta parole. Modèle en ligne : LawDepot Canada —
            entente entre actionnaires et billet à ordre, document unique de
            7,50 $ à 119 $ (le prix exact s&apos;affiche au paiement), ou
            abonnement Pro à 131,88 $ par année pour tous les documents.
            D&apos;autres modèles existent : MegaDox, 29,99 $ le modèle, et
            Captain Legal, dès 4,90 $ le document.
          </li>
          <li>
            Ne signe rien sous pression. Si ton associé te presse, dis-lui
            que tu fais évaluer l&apos;entreprise d&apos;abord — c&apos;est
            normal, et ça protège les deux.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Deux choses à savoir, honnêtement : LawDepot ne vend pas de modèle
          appelé « entente d&apos;achat-vente » — les modèles qui servent ici
          sont l&apos;entente entre actionnaires et le billet à ordre. Et
          Rocket Lawyer, qu&apos;on voit souvent en ligne, c&apos;est un
          modèle américain — pas pour le Canada.
        </p>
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
          une commission de 30 %, et ça ne te coûte pas plus cher. On te le
          montre parce que c&apos;est ce que les Canadiens utilisent pour
          vrai.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, les proprios qui s&apos;en sont sortis avaient trois
          choses : une évaluation indépendante, un paiement échelonné, et tout
          par écrit. Et la BDC le confirme : le financement vendeur, c&apos;est
          normal, les banques le voient d&apos;un bon œil, et ça aide même à
          obtenir le prêt bancaire pour le reste du prix.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de payer le prix trouvé sur Google sans
          évaluation — c&apos;est le prix de ton associé, pas la vraie valeur
          de l&apos;entreprise. Et l&apos;autre erreur, c&apos;est de prendre
          un prêt à taux élevé pour payer d&apos;un coup : tu règles un
          problème en t&apos;en créant un plus gros. L&apos;entente, ça
          s&apos;écrit quand tout va bien — pas quand ça casse.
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
              href="/EMPIREBUSINESS/revenus-en-chute"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton resto ou ton gym a perdu la moitié de ses revenus ? →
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
              href="/EMPIREBUSINESS/impots-6-ans-arc"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Tu n&apos;as pas déclaré tes impôts depuis 6 ans ? →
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
