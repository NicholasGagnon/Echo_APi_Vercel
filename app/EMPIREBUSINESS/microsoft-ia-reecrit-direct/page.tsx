/*
  INFO PAGE — EMPIRE BUSINESS (vague 7, post #20)
  Page : /EMPIREBUSINESS/microsoft-ia-reecrit-direct
  URL : https://echosai.ca/EMPIREBUSINESS/microsoft-ia-reecrit-direct
  Titre : Microsoft veut breveter une IA qui réécrit les paroles en direct — même les vidéos en direct pourront mentir
  Preuves (lecture directe dans le navigateur par Carte, 3 déc. 2026) :
  - Demande de brevet Microsoft US 2026/0341309 A1, déposée le 29 avril 2025, publiée le
    29 octobre 2026 : « AI-powered near-real-time enhancement of live videos » (repérée par
    Patentlyze, fin nov. 2026). Une IA écoute un discours en direct, remplace des mots, et
    ajuste la bouche et le visage de l'orateur pour que l'image colle au nouveau son.
    Usages cités : traduction instantanée (l'orateur parle la langue du spectateur, lèvres
    synchronisées), suppression des « euh » et des bégaiements, retrait des mots offensants
    selon le profil de chaque spectateur. Délai : 1 à 10 secondes entre le direct réel et le
    direct que tu vois.
  - IMPORTANT SUR LE NOM : « BlueBeam » n'existe PAS comme projet Microsoft. Bluebeam est
    une autre entreprise (logiciels PDF pour la construction, groupe Nemetschek). Ce qui
    correspond EXACTEMENT à la description de Nico (traduction instantanée, plusieurs
    langues, Microsoft veut breveter, exemple du président qui fait un discours), c'est
    la demande de brevet US 2026/0341309 A1 ci-dessus.
  - Microsoft n'a annoncé AUCUN produit concret ; une demande de brevet reste une intention.
  - En Europe, depuis le 2 août 2026, l'article 50 du règlement européen sur l'IA oblige
    à signaler les hypertrucages (vidéos dont les paroles ou le visage ont été manipulés).
  Sources : https://microsoft.developpez.com/actu/388814/Microsoft-depose-un-brevet-pour-une-IA-capable-de-modifier-ce-que-disent-les-personnes-lors-d-emissions-en-direct-en-changeant-les-paroles-des-intervenants-et-en-ajustant-leurs-expressions-faciales/
  https://ultimatepocket.com/actualite-meme-les-videos-en-direct-pourront-mentir-microsoft-va-breveter-une-ia-qui-reecrit-les-paroles-et-les-levres-en-temps-reel/
  https://www.unite.ai/ko/ai-could-soon-edit-live-videos-in-real-time/
  Affiliation : AUCUNE — outils cités gratuits (recherche inversée Google Lens, InVID,
  Content Credentials / C2PA — standard ouvert, pas de programme d'affiliation trouvé).
  ⚠️ PRÉCISION : le texte du post dit « Microsoft vient de breveter » alors que
  c'est une demande de brevet PUBLIÉE, pas un brevet accordé — l'article le dit
  clairement, le post est à valider tel quel au veto de Kelsie.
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
    "Microsoft veut breveter une IA qui réécrit les paroles en direct — même les vidéos en direct pourront mentir | EMPIRE BUSINESS",
  description:
    "Microsoft vient de breveter une IA qui peut changer ce que dit quelqu'un en direct — et lui faire bouger les lèvres comme s'il l'avait vraiment dit. Voici comment repérer une vidéo truquée avant de la croire.",
  openGraph: {
    title:
      "Microsoft veut breveter une IA qui réécrit les paroles en direct — même les vidéos en direct pourront mentir",
    description:
      "Microsoft vient de breveter une IA qui peut changer ce que dit quelqu'un en direct — et lui faire bouger les lèvres comme s'il l'avait vraiment dit. Voici comment repérer une vidéo truquée avant de la croire.",
    url: "https://echosai.ca/EMPIREBUSINESS/microsoft-ia-reecrit-direct",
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
    title: "Microsoft veut breveter une IA qui réécrit les paroles en direct — même les vidéos en direct pourront mentir",
    description: "Microsoft vient de breveter une IA qui peut changer ce que dit quelqu'un en direct — et lui faire bouger les lèvres comme s'il l'avait vraiment dit. Voici comment repérer une vidéo truquée avant de la croire.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function MicrosoftIaReecritDirect() {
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
            20. Microsoft — vidéo en direct
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Microsoft veut breveter une IA qui réécrit les paroles en direct
            — même les vidéos en direct pourront mentir
          </h1>
          <p className="text-lg text-zinc-200">
            Microsoft vient de breveter une IA qui peut changer ce que dit
            quelqu&apos;un EN DIRECT — et lui faire bouger les lèvres comme
            s&apos;il l&apos;avait vraiment dit. Ton président préféré
            pourrait dire une chose à la télé… et une autre sur ton
            téléphone. Voici comment repérer une vidéo truquée avant de la
            croire.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Microsoft vient de déposer une demande de brevet pour une
          intelligence artificielle capable de modifier ce que disent les
          personnes pendant une émission en direct — et d&apos;ajuster les
          mouvements de leur bouche et l&apos;expression de leur visage
          pour que tout colle.
        </p>
        <p className="text-lg text-zinc-300">
          Concrètement, le système écoute un discours pendant qu&apos;il
          est prononcé, repère certains mots, les supprime ou les remplace,
          puis retouche l&apos;image pour que les lèvres suivent le
          nouveau son. La demande de brevet (numéro US 2026/0341309 A1,
          déposée le 29 avril 2025, publiée le 29 octobre 2026) décrit des
          agents IA qui travaillent avec un délai de quelques secondes
          seulement — 1 à 10 secondes de décalage entre le direct réel et
          le direct que tu vois.
        </p>
        <p className="text-lg text-zinc-300">
          L&apos;usage le plus parlant, c&apos;est la traduction
          instantanée : tu regardes un président faire un discours, tu
          l&apos;entends dans ta langue, avec sa propre voix, et ses
          lèvres bougent comme s&apos;il parlait vraiment ta langue. Mais
          le brevet va plus loin que la traduction : la même technologie
          peut retirer les « euh », corriger un lapsus, effacer un mot
          jugé offensant — et le faire différemment pour chaque
          spectateur, selon son profil (langue, âge, culture, religion).
          Chacun recevrait sa propre version du même direct.
        </p>
        <p className="text-lg text-zinc-300">
          Microsoft n&apos;a annoncé aucun produit concret, et une demande
          de brevet reste une intention : les géants de la tech en
          déposent des milliers chaque année et beaucoup ne deviennent
          jamais des produits. Mais les briques existent déjà : Microsoft
          Teams traduit déjà les réunions en direct, Meta double déjà les
          Reels enregistrés avec synchronisation des lèvres, et Microsoft
          Research a montré en 2024 un modèle (VASA-1) capable
          d&apos;animer un visage à partir d&apos;une seule photo.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Jusqu&apos;ici, la règle était simple : une vidéo en direct,
          c&apos;était une preuve. Un enregistrement pouvait être truqué,
          mais un direct, non. Si cette technologie arrive, cette règle
          tombe.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Un faux témoignage client qui vante ton concurrent — ou qui
            descend ta boutique — en vidéo, visage et voix parfaits.
          </li>
          <li>
            Un faux message de ton patron ou d&apos;un fournisseur qui te
            demande de payer une facture urgente, en appel vidéo.
          </li>
          <li>
            Une fausse promo de ta propre entreprise qui circule sur
            Facebook avec ton logo et un porte-parole qui n&apos;a jamais
            dit ça.
          </li>
          <li>
            Un discours politique dont chaque camp voit une version
            différente — et chacun est convaincu d&apos;avoir entendu la
            vérité.
          </li>
          <li>
            Le danger, ce n&apos;est pas la traduction en direct : c&apos;est
            que la retouche devienne invisible et instantanée. Quand tu ne
            peux plus faire confiance à ce que tu vois et entends, tu ne
            peux plus décider vite — et décider vite, pour une PME ou un
            travailleur autonome, c&apos;est souvent ce qui fait la
            différence entre gagner un client et perdre de l&apos;argent.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          Se protéger ne coûte rien : ce sont des réflexes gratuits, et
          ils protègent autant contre l&apos;IA de demain que contre les
          arnaques d&apos;aujourd&apos;hui.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Ne crois jamais une vidéo seule. Une vidéo, même en direct,
            n&apos;est plus une preuve à elle seule. Avant de réagir —
            surtout avant de payer, d&apos;embaucher ou de signer quoi que
            ce soit — vérifie la source : est-ce la chaîne officielle ?
            Est-ce que la même information existe ailleurs, sur le site
            officiel de l&apos;entreprise ou de la personne ? Si une vidéo
            spectaculaire n&apos;existe nulle part ailleurs, méfie-toi.
          </li>
          <li>
            Exige la version brute quand ça compte. Le brevet de Microsoft
            lui-même prévoit de conserver l&apos;enregistrement original
            non modifié comme « vérité terrain », pour pouvoir vérifier la
            version retouchée. Retiens l&apos;idée : quand une vidéo sert
            de preuve — témoignage, promesse d&apos;un fournisseur,
            annonce d&apos;un partenaire — demande la version brute, non
            montée. Un interlocuteur honnête n&apos;a aucune raison de
            refuser.
          </li>
          <li>
            Vérifie les signaux : la mention obligatoire existe déjà en
            Europe. En Europe, depuis le 2 août 2026, l&apos;article 50 du
            règlement européen sur l&apos;intelligence artificielle oblige
            ceux qui diffusent une vidéo dont les paroles ou le visage ont
            été manipulés par l&apos;IA à le signaler au public. Si tu
            regardes une vidéo qui vient d&apos;Europe et qu&apos;elle
            n&apos;affiche aucune mention alors que le contenu semble
            retouché, c&apos;est déjà un drapeau rouge.
          </li>
          <li>
            Utilise les outils de vérification gratuits. La recherche
            inversée d&apos;image et de vidéo (Google Lens, par exemple)
            retrouve d&apos;où vient vraiment un extrait et s&apos;il a
            déjà circulé avec un autre contexte. InVID (extension gratuite
            pour navigateur) décortique une vidéo image par image, vérifie
            les métadonnées et retrouve les versions antérieures. Content
            Credentials (standard C2PA) : de plus en plus d&apos;appareils
            et de logiciels signent les photos et vidéos avec leur
            origine. Une vidéo sans aucune signature d&apos;origine, qui
            fait une grosse affirmation, mérite un doute de plus.
          </li>
          <li>
            La règle d&apos;or pour ton entreprise : deux canaux, jamais un
            seul. Mets en place une règle simple avec ton équipe : aucune
            décision d&apos;argent sur la base d&apos;une seule vidéo. Un
            fournisseur qui te demande un paiement en vidéo ? Tu confirmes
            par courriel ou par téléphone, sur un numéro que tu connais
            déjà. Un client qui t&apos;envoie une vidéo pour prouver
            quelque chose ? Tu demandes le document écrit qui va avec. Ça
            prend deux minutes, et ça bloque la quasi-totalité des
            arnaques de ce type — pas seulement celles à l&apos;IA.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          <a
            href="https://microsoft.developpez.com/actu/388814/Microsoft-depose-un-brevet-pour-une-IA-capable-de-modifier-ce-que-disent-les-personnes-lors-d-emissions-en-direct-en-changeant-les-paroles-des-intervenants-et-en-ajustant-leurs-expressions-faciales/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Lire l&apos;article sur la demande de brevet (Developpez.com) →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié. C&apos;est un article de
          presse qui décrit la demande de brevet US 2026/0341309 A1.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          La bonne nouvelle, c&apos;est que se protéger ne coûte rien :
          vérifier la source, exiger la version brute, confirmer par un
          deuxième canal. Ce sont des réflexes gratuits. Et l&apos;Europe
          a déjà mis une règle en place : depuis le 2 août 2026, une
          vidéo truquée par l&apos;IA doit l&apos;afficher. La mention
          obligatoire existe déjà — il suffit de la chercher.
        </p>
        <p className="text-lg text-zinc-300">
          Et le brevet lui-même le reconnaît : Microsoft prévoit de garder
          l&apos;enregistrement original comme « vérité terrain ». Même
          ceux qui construisent cette technologie savent qu&apos;il faudra
          pouvoir vérifier. La version brute, c&apos;est la preuve — et
          demander la version brute, c&apos;est gratuit.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de croire une seule vidéo — surtout
          avant de payer, d&apos;embaucher ou de signer. Une vidéo
          spectaculaire, un visage connu, une voix parfaite : ça ne prouve
          plus rien tout seul. Une seule vidéo, un seul canal, une seule
          source — c&apos;est exactement le piège. Deux minutes de
          vérification — la source, la version brute, un deuxième canal —
          et le piège se referme tout seul.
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
              href="/EMPIREBUSINESS/avis-google-2-avis-40-ans"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              2 avis Google après 40 ans d&apos;entreprise — voici comment
              récolter des avis sans courir après tes clients →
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
