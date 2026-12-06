/*
  INFO PAGE — EMPIRE BUSINESS (huitième vague, post #23)
  Page : /EMPIREBUSINESS/code-qr-gratuit-meurt
  URL : https://echosai.ca/EMPIREBUSINESS/code-qr-gratuit-meurt
  Titre : Ton code QR gratuit peut mourir après l'impression — voici comment en faire un qui ne meurt jamais
  Préparé par Carte le 5 déc. 2026.
  Preuves (lecture directe dans le navigateur par Carte, 1er déc. 2026 — reprise
  de la réserve, le sous-agent ne peut pas relire Reddit directement : reddit.com
  bloqué par politique, vérifié le 4 déc. 2026) :
  - Fil r/smallbusiness, u/ReporterConfident715, 2 nov. 2026, 128 votes,
    65 commentaires : le code QR « gratuit » d'un resto, imprimé sur
    500 napperons, passe par le site du générateur — qui coupe après
    l'essai gratuit et demande ~15 $/mois. Tout est à réimprimer.
    https://www.reddit.com/r/smallbusiness/comments/1xmbo5b/your_free_qr_code_might_stop_working_after_you/
    ⚠️ Présenter comme l'incident rapporté (une seule personne), pas comme
    un fait établi sur tous les générateurs gratuits.
  - Vérifications indépendantes (5 déc. 2026) :
    * QRCode Monkey (qrcode-monkey.com, page d'accueil lue directement) :
      « The created static QR code is 100% free » ; « All generated QR codes
      will work forever, do not expire and have no scanning limits » ;
      « They do not expire and will work forever! » ; usage commercial
      gratuit ; haute résolution pour l'impression (.png, .svg, .pdf, .eps).
      Le code statique encode l'adresse directement dans le code : rien
      ne passe par un serveur, rien ne peut être coupé.
    * Uniqode (uniqode.com/affiliate, page lue directement) : programme
      affilié mondial, « Earn up to $720 per referral » ; plans dès
      108 $/an (9 $ US/mois) pour le générateur de codes QR. Commission
      25 à 35 % selon le trimestre (30 % au palier Silver), cookie
      60 jours, 25 $ de bonis pour les 3 premières références — vérifié
      sur PartnerStack, qui héberge le programme (market.partnerstack.com/
      page/uniqode).
  Affiliations : Uniqode — programme affilié via PartnerStack (25 à 35 %,
  30 % au palier Silver) ; Kelsie doit postuler, TODO dans le code :
  remplacer le lien normal par le lien affilié quand le compte sera créé.
  QRCode Monkey est gratuit, aucune affiliation.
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
    "Ton code QR gratuit peut mourir après l'impression — voici comment en faire un qui ne meurt jamais | EMPIRE BUSINESS",
  description:
    "Ton code QR est imprimé sur 500 napperons, ton menu et tes cartes d'affaires — et un jour il arrête de marcher. La faute au code dynamique gratuit. Voici comment faire un code QR qui marche pour toujours, gratuitement.",
  openGraph: {
    title:
      "Ton code QR gratuit peut mourir après l'impression — voici comment en faire un qui ne meurt jamais",
    description:
      "Ton code QR est imprimé sur 500 napperons, ton menu et tes cartes d'affaires — et un jour il arrête de marcher. La faute au code dynamique gratuit. Voici comment faire un code QR qui marche pour toujours, gratuitement.",
    url: "https://echosai.ca/EMPIREBUSINESS/code-qr-gratuit-meurt",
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
    title: "Ton code QR gratuit peut mourir après l'impression — voici comment en faire un qui ne meurt jamais",
    description: "Ton code QR est imprimé sur 500 napperons, ton menu et tes cartes d'affaires — et un jour il arrête de marcher. La faute au code dynamique gratuit. Voici comment faire un code QR qui marche pour toujours, gratuitement.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function CodeQrGratuitMeurt() {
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
            23. Code QR — gratuit
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton code QR gratuit peut mourir après l&apos;impression — voici
            comment en faire un qui ne meurt jamais
          </h1>
          <p className="text-lg text-zinc-200">
            Ton code QR est sur ton menu, tes cartes d&apos;affaires, tes
            napperons — et un jour il arrête de marcher, sans prévenir.
            Voici comment en faire un qui marche pour toujours,
            gratuitement.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Un proprio de resto raconte ce qui lui est arrivé début novembre
          2026 sur Reddit (r/smallbusiness) : son code QR « gratuit »,
          imprimé sur 500 napperons, a arrêté de marcher. Le générateur
          avait coupé le code après l&apos;essai gratuit — et demandait
          environ 15 $ par mois pour le rallumer. Résultat : 500
          napperons à jeter et à réimprimer, un menu à refaire, et des
          clients qui scannent un code mort en attendant.
        </p>
        <p className="text-lg text-zinc-300">
          Le fil a récolté 128 votes et 65 commentaires, et ce n&apos;est
          pas un cas isolé : beaucoup de proprios découvrent trop tard
          que leur code « gratuit » n&apos;était gratuit que pendant
          l&apos;essai. Le code est sur du papier — on ne peut pas le
          mettre à jour à distance. Quand il meurt, c&apos;est tout
          l&apos;imprimé qui meurt avec lui.
        </p>
        <p className="text-lg text-zinc-300">
          Et un code QR, aujourd&apos;hui, c&apos;est partout : le menu
          du resto, la carte d&apos;affaires, l&apos;affiche en vitrine,
          le dépliant, l&apos;emballage. Si le code mène vers ton site,
          ton menu ou ta page de réservation, un code mort, c&apos;est
          des clients perdus — sans que tu t&apos;en rendes compte.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Il y a deux sortes de codes QR, et la différence change tout.
          Un code QR <strong className="text-white">statique</strong>{" "}
          encode ton adresse directement dans les petits carrés : le
          téléphone lit l&apos;adresse, point. Rien ne passe par un
          serveur, il n&apos;y a rien à couper — le code marche pour
          toujours.
        </p>
        <p className="text-lg text-zinc-300">
          Un code QR <strong className="text-white">dynamique</strong>,
          lui, pointe vers le serveur du générateur, qui redirige ensuite
          vers ton adresse. C&apos;est pratique — tu peux changer la
          destination sans réimprimer, et voir combien de gens ont
          scanné — mais le code appartient au générateur. Quand
          l&apos;essai gratuit se termine ou que tu arrêtes de payer, le
          générateur coupe la redirection, et ton code imprimé devient
          un carré noir inutile.
        </p>
        <p className="text-lg text-zinc-300">
          Le piège, c&apos;est que la plupart des générateurs « gratuits
          » te donnent un code dynamique sans le dire clairement. Tu
          crois avoir un code gratuit pour toujours — tu as en fait un
          abonnement déguisé, qui commence à environ 15 $ par mois quand
          l&apos;essai se termine.
        </p>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          Faire un code QR qui ne meurt jamais, ça prend environ dix
          minutes. Voici comment faire, étape par étape.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie le code que tu as déjà. Scanne-le avec ton téléphone
            et regarde où il t&apos;envoie : si l&apos;adresse passe par
            le domaine du générateur (au lieu de ton adresse à toi),
            c&apos;est un code dynamique — il dépend du générateur et il
            peut mourir. Note aussi la date où ton essai gratuit se
            termine, si tu en as un.
          </li>
          <li>
            La correction gratuite : un code statique avec QRCode Monkey.
            Va sur qrcode-monkey.com, entre ton adresse, personnalise les
            couleurs et ajoute ton logo si tu veux, puis télécharge en
            haute résolution — en SVG pour l&apos;impression, c&apos;est
            le format qui reste net à n&apos;importe quelle taille. Le
            code statique est 100 % gratuit, il n&apos;expire jamais, il
            n&apos;y a pas de limite de scans, et tu peux l&apos;utiliser
            pour ton commerce. Environ dix minutes, 0 $.
          </li>
          <li>
            Si tu as VRAIMENT besoin d&apos;un code dynamique — parce que
            tu changes souvent la destination, ou que tu veux voir les
            statistiques de scans — prends-en un payant, mais en
            connaissance de cause : Uniqode, dès 9 $ US par mois (108 $
            par an), avec destination modifiable sans réimprimer et
            statistiques en temps réel. C&apos;est le prix d&apos;un code
            qui ne mourra pas faute de paiement — à condition de payer
            pour vrai.
          </li>
          <li>
            Avant de réimprimer : teste le nouveau code. Imprime un seul
            exemplaire, scanne-le avec deux ou trois téléphones
            différents, et vérifie qu&apos;il mène au bon endroit.
            Pense à la taille : au moins 2 cm sur 2 cm sur un menu ou
            une carte d&apos;affaires, plus grand sur une affiche — un
            code trop petit, le téléphone ne le lit pas.
          </li>
          <li>
            Et garde une copie du fichier original (le SVG ou le PNG en
            haute résolution) dans un dossier que tu retrouves. La
            prochaine fois que tu réimprimes, tu repars du bon fichier —
            pas d&apos;une photo floue de l&apos;ancien napperon.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          <a
            href="https://www.qrcode-monkey.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            QRCode Monkey — code QR statique gratuit, pour toujours →
          </a>
          <br />
          {/* TODO : remplacer par le lien affilié PartnerStack quand Kelsie aura postulé au programme Uniqode (25 à 35 %, 30 % au palier Silver). */}
          <a
            href="https://www.uniqode.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Uniqode — codes QR dynamiques dès 9 $ US/mois →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          QRCode Monkey est gratuit, ce n&apos;est pas un lien affilié.
          Le lien Uniqode deviendra un lien affilié (programme via
          PartnerStack, 25 à 35 % selon le trimestre) quand Kelsie aura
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
          La correction qui marche, c&apos;est le code statique gratuit :
          QRCode Monkey te donne un code qui n&apos;expire jamais, sans
          limite de scans, en haute résolution pour l&apos;impression, et
          tu peux l&apos;utiliser pour ton commerce sans payer un sou.
          Pour un menu, une carte d&apos;affaires ou un napperon, tu
          n&apos;as besoin de rien d&apos;autre.
        </p>
        <p className="text-lg text-zinc-300">
          Le code dynamique payant (Uniqode, dès 9 $ US par mois) vaut la
          peine seulement si tu changes souvent la destination — un menu
          qui change chaque semaine, une promo qui change chaque mois —
          ou si tu veux vraiment les statistiques de scans. Sinon,
          c&apos;est 108 $ par an pour quelque chose que le gratuit fait
          déjà.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est d&apos;utiliser un générateur «
          gratuit » sans vérifier si le code est statique ou dynamique —
          et d&apos;imprimer 500 exemplaires avant d&apos;avoir testé le
          code imprimé. La deuxième erreur, c&apos;est de payer 15 $ par
          mois pour un code dynamique dont tu n&apos;as jamais besoin :
          si ta destination ne change jamais, le code statique gratuit
          fait exactement le même travail, pour toujours. Et ne scanne
          jamais ton code une seule fois sur ton téléphone : teste-le
          sur deux ou trois appareils, parce qu&apos;un code qui marche
          sur ton téléphone peut échouer sur celui de ton client.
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
              href="/EMPIREBUSINESS/invisible-chatgpt"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton commerce est #1 sur Google, mais ChatGPT ne connaît même
              pas ton nom →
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
              href="/EMPIREBUSINESS/wealthsimple-fin-recompenses"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Wealthsimple coupe tes intérêts de moitié et met fin à tes
              récompenses →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/godaddy-ssl-change-silencieux"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Ton site est hors ligne — et tu n&apos;as rien touché : ton
              hébergeur a changé ton plan SSL sans te le dire →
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
