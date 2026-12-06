/*
  INFO PAGE — EMPIRE BUSINESS (vague 7, post #22)
  Page : /EMPIREBUSINESS/godaddy-ssl-change-silencieux
  URL : https://echosai.ca/EMPIREBUSINESS/godaddy-ssl-change-silencieux
  Titre : Ton site est hors ligne — et tu n'as rien touché : ton hébergeur a changé ton plan SSL sans te le dire
  Préparé par Carte le 4 déc. 2026.
  Preuves (lecture directe dans le navigateur par Carte, 2 déc. 2026 — reprise
  de la réserve, le sous-agent ne peut pas relire Reddit directement : reddit.com
  bloqué par politique, vérifié le 4 déc. 2026) :
  - Fil r/sysadmin, u/matteosisson, 29 nov. 2026, 470 votes, 125 commentaires :
    client GoDaddy depuis 16 ans, 3 produits simples. L'ancien plan SSL qui
    s'installait tout seul sur l'hébergement cPanel est devenu un plan autogéré ;
    certificat expiré, site hors ligne avec une page « coming soon » ; un
    technicien a ajouté un hébergement amélioré au compte sans permission et
    retiré l'ancien certificat.
    https://old.reddit.com/r/sysadmin/comments/1y8r23x/godaddy_can_f_all_the_way_off/
    ⚠️ Présenter comme l'incident rapporté par un client (une seule personne),
    pas comme un fait établi sur GoDaddy en général. L'angle, c'est le
    changement silencieux + le produit ajouté sans permission.
  - Vérifications indépendantes (4 déc. 2026) :
    * Cloudflare plan gratuit 0 $/mois : certificat SSL universel inclus (émis
      et renouvelé automatiquement, domaine + www), DNS, CDN, protection DDoS.
      Mise en place ~1 h : ajouter le domaine, changer les serveurs de noms
      chez le registraire, mode SSL « Full (strict) ».
    * Let's Encrypt : gratuit, autorité de certification à but non lucratif
      (ISRG), certificats de 90 jours (64 jours dès fév. 2027), renouvellement
      automatique via Certbot (EFF).
    * GoDaddy DV SSL : ~71,88 $/an autogéré (5,99 $/mois, terme 3 ans) à
      119,88 $/an entièrement géré — même chiffrement DV que le certificat
      gratuit. Tu payes l'installation et le service, pas une meilleure sécurité.
  Affiliations : AUCUNE — Cloudflare n'a pas de programme affilié public (les
  listes qui annoncent 25-30 % se contredisent avec le programme listé comme
  terminé ; le programme Partenaires est pour revendeurs/MSP, pas pour les
  blogueurs) ; Let's Encrypt est sans but lucratif, aucune affiliation. Les
  liens vers cloudflare.com et letsencrypt.org sont des liens normaux.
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
    "Ton site est hors ligne — et tu n'as rien touché : ton hébergeur a changé ton plan SSL sans te le dire | EMPIRE BUSINESS",
  description:
    "Ton certificat SSL a expiré, ton site est hors ligne, et ton hébergeur a ajouté un produit à ton compte sans ta permission. Voici comment remettre ton site en ligne gratuitement, en une heure.",
  openGraph: {
    title:
      "Ton site est hors ligne — et tu n'as rien touché : ton hébergeur a changé ton plan SSL sans te le dire",
    description:
      "Ton certificat SSL a expiré, ton site est hors ligne, et ton hébergeur a ajouté un produit à ton compte sans ta permission. Voici comment remettre ton site en ligne gratuitement, en une heure.",
    url: "https://echosai.ca/EMPIREBUSINESS/godaddy-ssl-change-silencieux",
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
    title: "Ton site est hors ligne — et tu n'as rien touché : ton hébergeur a changé ton plan SSL sans te le dire",
    description: "Ton certificat SSL a expiré, ton site est hors ligne, et ton hébergeur a ajouté un produit à ton compte sans ta permission. Voici comment remettre ton site en ligne gratuitement, en une heure.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function GodaddySslChangeSilencieux() {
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
            22. GoDaddy — SSL
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Ton site est hors ligne — et tu n&apos;as rien touché : ton
            hébergeur a changé ton plan SSL sans te le dire
          </h1>
          <p className="text-lg text-zinc-200">
            Ton site est hors ligne depuis ce matin. Tu n&apos;as rien
            touché — c&apos;est ton hébergeur qui a changé ton plan SSL
            sans te le dire, et un technicien a ajouté un produit à ton
            compte sans ta permission. Voici comment remettre ton site en
            ligne gratuitement, en une heure.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Un client GoDaddy depuis 16 ans, avec 3 produits simples, raconte
          ce qui lui est arrivé fin novembre 2026 sur Reddit (r/sysadmin) :
          son ancien plan SSL — celui qui s&apos;installait tout seul sur
          son hébergement — est devenu un plan autogéré, sans qu&apos;on
          le lui dise clairement. Résultat : son certificat a expiré, son
          site est tombé hors ligne avec une page « coming soon » à la
          place, et il l&apos;a découvert par hasard.
        </p>
        <p className="text-lg text-zinc-300">
          Et ce n&apos;est pas tout : en appelant le soutien, un technicien
          a ajouté un hébergement amélioré à son compte sans sa permission
          — et a retiré son ancien certificat par la même occasion. Le
          fil a récolté 470 votes et 125 commentaires : beaucoup de
          proprios de petits sites y racontent des changements
          semblables, découverts trop tard.
        </p>
        <p className="text-lg text-zinc-300">
          Un certificat SSL, c&apos;est le petit cadenas dans la barre
          d&apos;adresse : sans lui, les navigateurs bloquent ton site ou
          affichent un avertissement, et tes visiteurs partent. Pour une
          PME, un site hors ligne, c&apos;est des clients perdus — et
          souvent, tu ne t&apos;en rends compte que quand quelqu&apos;un
          te le dit.
        </p>
        <p className="text-lg text-zinc-300">
          Et pendant ce temps, GoDaddy vend ce même type de certificat
          entre environ 72 $ et 120 $ par an — alors que le chiffrement
          est exactement le même que celui d&apos;un certificat gratuit.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Avant, ton hébergeur installait le certificat SSL pour toi,
          automatiquement. Maintenant, beaucoup d&apos;hébergeurs vendent
          le certificat à part, en plan « autogéré » : c&apos;est à toi
          de l&apos;installer et de le renouveler. Si tu ne le fais pas —
          parce que personne ne te l&apos;a dit — le certificat expire et
          ton site tombe.
        </p>
        <p className="text-lg text-zinc-300">
          Les ajouts automatiques, c&apos;est un autre revenu : SSL,
          sécurité, sauvegardes… ces options se retrouvent dans ton
          panier ou dans ton compte, et si tu ne vérifies pas ta facture
          chaque mois, tu payes pour des choses que tu n&apos;as jamais
          demandées.
        </p>
        <p className="text-lg text-zinc-300">
          Et le pire : un certificat DV (validation de domaine) de GoDaddy
          et un certificat gratuit de Let&apos;s Encrypt utilisent le
          même chiffrement. La différence, ce n&apos;est pas la sécurité —
          c&apos;est le prix, et qui fait l&apos;installation. Tu payes
          pour le service, pas pour un meilleur cadenas.
        </p>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          Remettre ton site en ligne, gratuitement, ça prend environ une
          heure. Voici comment faire, étape par étape.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie ce qui s&apos;est passé. Connecte-toi à ton compte
            d&apos;hébergement : regarde le statut SSL de ton domaine et
            ta facture. Si un produit a été ajouté sans ta permission,
            retire-le et demande un remboursement. Note la date
            d&apos;expiration de ton certificat actuel — c&apos;est elle
            qui a mis ton site hors ligne.
          </li>
          <li>
            La correction gratuite : Cloudflare. Crée un compte gratuit
            (0 $ par mois), ajoute ton domaine, puis change les serveurs
            de noms chez ton registraire pour ceux que Cloudflare te
            donne. Mets le mode SSL sur « Full (strict) » et attends que
            la zone devienne active : le certificat SSL universel est
            émis et renouvelé automatiquement — il couvre ton domaine et
            le www. Environ une heure de travail, 0 $ par mois. Le plan
            gratuit inclut aussi le DNS, le CDN et la protection contre
            les attaques DDoS.
          </li>
          <li>
            Autre option, si tu gères ton propre serveur : Let&apos;s
            Encrypt avec Certbot. C&apos;est gratuit : une commande à
            lancer, et le renouvellement se fait tout seul. Les
            certificats durent 90 jours (64 jours à partir de février
            2027) — c&apos;est pour ça que le renouvellement automatique
            n&apos;est pas une option, c&apos;est obligatoire.
          </li>
          <li>
            Après la correction : mets une alerte de surveillance. Un
            vérificateur de disponibilité gratuit t&apos;avertit si ton
            site tombe ou si ton certificat approche de
            l&apos;expiration. Et vérifie ta facture d&apos;hébergement
            chaque mois : un ajout silencieux, ça se repère en 30
            secondes quand on regarde.
          </li>
          <li>
            Si ton hébergeur actuel te facture le SSL : compare. Un
            certificat DV, c&apos;est le même chiffrement gratuit ou
            payant — tu payes l&apos;installation et le service, pas une
            meilleure sécurité. Entre environ 72 $ et 120 $ par an chez
            GoDaddy, contre 0 $ chez Cloudflare ou Let&apos;s Encrypt :
            le calcul se fait vite.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          <a
            href="https://www.cloudflare.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Cloudflare — plan gratuit (SSL universel inclus) →
          </a>
          <br />
          <a
            href="https://letsencrypt.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Let&apos;s Encrypt — certificats gratuits →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ces liens ne sont pas des liens affiliés : Cloudflare
          n&apos;a pas de programme affilié public, et Let&apos;s Encrypt
          est un organisme sans but lucratif. Ce sont des liens directs
          vers les sites officiels.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          La correction qui revient dans le fil, c&apos;est de sortir le
          SSL des mains de l&apos;hébergeur : le plan gratuit de
          Cloudflare (0 $ par mois, certificat SSL universel émis et
          renouvelé automatiquement, DNS, CDN et protection DDoS inclus)
          ou Let&apos;s Encrypt avec Certbot (gratuit, renouvellement
          automatique). Dans les deux cas, le certificat se renouvelle
          tout seul — plus jamais d&apos;expiration surprise.
        </p>
        <p className="text-lg text-zinc-300">
          Et le point clé : le chiffrement est le même. Un certificat DV
          gratuit et un certificat DV à 120 $ par an protègent ton site
          exactement pareil. Ce que tu payes chez un hébergeur, c&apos;est
          quelqu&apos;un qui l&apos;installe pour toi — pas un meilleur
          cadenas.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de payer pour un certificat DV en
          pensant acheter plus de sécurité — et de laisser le mode SSL
          sur « Flexible » dans Cloudflare : ça crée des boucles de
          redirection, il faut « Full (strict) ». La deuxième erreur,
          c&apos;est de croire que ton hébergeur renouvelle pour toi :
          vérifie la date d&apos;expiration toi-même, et mets une alerte.
          Et n&apos;oublie pas : les certificats ne durent que 90 jours
          (64 jours dès février 2027) — sans renouvellement automatique,
          ton site retombera.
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
              href="/EMPIREBUSINESS/avis-google-2-avis-40-ans"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              2 avis Google après 40 ans d&apos;entreprise — voici comment
              récolter des avis sans courir après tes clients →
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
