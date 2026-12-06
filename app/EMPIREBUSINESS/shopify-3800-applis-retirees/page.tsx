/*
  INFO PAGE — EMPIRE BUSINESS (vague 6, post #18)
  Page : /EMPIREBUSINESS/shopify-3800-applis-retirees
  URL : https://echosai.ca/EMPIREBUSINESS/shopify-3800-applis-retirees
  Titre : Shopify a retiré 3 800 applis en une nuit — voici comment vérifier les tiennes avant le 15 janvier
  Preuves Reddit (lecture directe dans le navigateur par Carte, agent principal, 2 déc. 2026 au matin ;
  le sous-agent qui a construit le lot n'a pas pu relire Reddit — domaine bloqué pour browser.open dans sa session) :
  - Fil : r/Shopify, u/BaptisteNo, 26 nov. 2026, 39 votes, 44 commentaires —
    https://old.reddit.com/r/shopify/comments/1y686sj/shopify_pulled_3800_apps_from_its_store_overnight/
    Annoncé le 5 nov. 2026, les applis publiques avaient 15 jours (jusqu'au 20 nov.) pour ajouter
    une liste d'IP autorisées ; celles qui ont manqué ont été retirées de l'App Store et bloquées
    pour les nouvelles installations — plus de 3 800 retirées en 24 h. Les applis déjà installées
    marchent encore pour l'instant ; avertissements dans l'admin dès le 15 janv. 2027, rejets des
    requêtes dès le 1er avr. 2027. Une boutique peut perdre une appli (avis, livraison, ventes
    additionnelles) sans avoir rien fait — le développeur a manqué un délai que le proprio n'a
    jamais vu.
    ⚠️ Seulement 39 votes — la valeur, c'est les dates, pas les votes. L'affirmation Triple Whale /
    faille PCI est contestée dans le fil — elle n'est PAS présentée comme un fait dans l'article.
  Vérifications indépendantes (recherche web, 2 déc. 2026) :
  - Annonce officielle de Shopify, forum développeurs, 5 nov. 2026
    (https://community.shopify.dev/t/app-security-updates-ip-allowlist-is-now-required/39445) :
    liste d'IP autorisées obligatoire pour chaque appli publique qui appelle l'API d'admin ;
    opérations en lot bloquées dès le 12 nov. 2026 ; applis retirées de l'App Store et bloquées
    pour les nouvelles installations dès le 20 nov. 2026 à 23 h 59 HE ; les applis sans liste
    sont signalées dans Paramètres > Applis ; les installations existantes marchent jusqu'au
    1er avr. 2027 ; jetons hors ligne sans expiration : retrait de l'App Store dès le
    1er janv. 2027.
  - Shopifreaks, 25 nov. 2026 : plus de 3 800 applis retirées dans les 24 h suivant l'échéance
    du 20 nov. (chiffres de Zachary McClung) ; avertissements dans l'admin dès le 15 janv. 2027 ;
    rejets des requêtes API dès le 1er avr. 2027.
  - Ranksy (outil de suivi de l'App Store), 24 nov. : 3 805 fiches disparues en 48 h.
  - Plusieurs sources (PluginOS, LearnWoo, UltraByRich) confirment le calendrier ; Shopify
    n'a pas publié de chiffre officiel — les comptes viennent d'outils de suivi indépendants.
    Le total de 7 000+ applis retirées depuis la mi-octobre couvre six semaines et des retraits
    sans rapport avec la liste d'IP — l'article utilise le chiffre de 3 800 pour la vague du
    20 nov. Quatre applis retirées sur cinq n'avaient aucun avis : ce sont surtout de petites
    applis peu utilisées — mais une boutique peut quand même en dépendre.
  Affiliation : AUCUNE — la solution est une méthode (vérifier, puis remplacer avant les
  échéances) ; aucune appli de remplacement n'est nommée dans le fil, et aucun programme
  affilié n'a été inventé.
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
    "Shopify a retiré 3 800 applis en une nuit — voici comment vérifier les tiennes avant le 15 janvier | EMPIRE BUSINESS",
  description:
    "Shopify a retiré 3 800 applis de sa boutique en une nuit. La tienne peut disparaître sans que tu aies rien fait — et elle arrête de marcher le 1er avril. Voici comment vérifier tes applis avant qu'il soit trop tard.",
  openGraph: {
    title:
      "Shopify a retiré 3 800 applis en une nuit — voici comment vérifier les tiennes avant le 15 janvier",
    description:
      "Shopify a retiré 3 800 applis de sa boutique en une nuit. La tienne peut disparaître sans que tu aies rien fait — et elle arrête de marcher le 1er avril. Voici comment vérifier tes applis avant qu'il soit trop tard.",
    url: "https://echosai.ca/EMPIREBUSINESS/shopify-3800-applis-retirees",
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
    title: "Shopify a retiré 3 800 applis en une nuit — voici comment vérifier les tiennes avant le 15 janvier",
    description: "Shopify a retiré 3 800 applis de sa boutique en une nuit. La tienne peut disparaître sans que tu aies rien fait — et elle arrête de marcher le 1er avril. Voici comment vérifier tes applis avant qu'il soit trop tard.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function Shopify3800ApplisRetirees() {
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
            18. Shopify — 3 800 applis
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Shopify a retiré 3 800 applis en une nuit — voici comment
            vérifier les tiennes avant le 15 janvier
          </h1>
          <p className="text-lg text-zinc-200">
            Shopify a retiré 3 800 applis de sa boutique en une nuit. La
            tienne peut disparaître sans que tu aies rien fait — et elle
            arrête de marcher le 1er avril. Voici comment vérifier tes
            applis avant qu&apos;il soit trop tard.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Le 5 novembre 2026, Shopify a dit aux développeurs d&apos;applis
          une chose simple : d&apos;ici 15 jours, chaque appli publique
          doit avoir une liste d&apos;IP autorisées — la liste des adresses
          de serveurs autorisées à utiliser le jeton de l&apos;appli. Celles
          qui utilisent des opérations en lot avaient jusqu&apos;au 12
          novembre. Les autres, jusqu&apos;au 20 novembre à 23 h 59, heure
          de l&apos;Est.
        </p>
        <p className="text-lg text-zinc-300">
          Le 21 novembre, le verdict est tombé : plus de 3 800 applis
          avaient été retirées de l&apos;App Store dans les 24 heures
          suivant l&apos;échéance. Un outil de suivi en a compté 3 805
          disparues en 48 heures. Retirées de la boutique, bloquées pour
          les nouvelles installations. Et le pire : toi, propriétaire de
          boutique, tu n&apos;as jamais vu ce délai. C&apos;est le
          développeur de ton appli qui l&apos;a manqué — et c&apos;est ta
          boutique qui peut en payer le prix.
        </p>
        <p className="text-lg text-zinc-300">
          Pour l&apos;instant, tes applis installées marchent encore. Mais
          regarde les dates : dès le 15 janvier 2027, Shopify affiche des
          avertissements dans ton admin pour les applis non conformes. Et
          le 1er avril 2027, leurs requêtes à l&apos;API sont rejetées —
          tes applis arrêtent de marcher. Ton appli d&apos;avis clients,
          ton appli de livraison, ton appli de ventes additionnelles :
          elles peuvent s&apos;arrêter un matin d&apos;avril, sans que tu
          aies touché à quoi que ce soit.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi : la plupart des applis retirées
          sont petites — quatre sur cinq n&apos;avaient aucun avis, et
          beaucoup n&apos;étaient presque pas utilisées. Et le chiffre de
          7 000 applis qu&apos;on voit passer couvre six semaines et des
          retraits qui n&apos;ont rien à voir avec cette règle. Le vrai
          chiffre de la vague du 20 novembre, c&apos;est 3 800. Mais
          « petite appli » ne veut pas dire « appli inutile » : si c&apos;est
          elle qui gère tes avis ou ta livraison, sa disparition, c&apos;est
          ton commerce qui ralentit.
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          Une liste d&apos;IP autorisées, c&apos;est une liste d&apos;adresses
          de serveurs. Avec elle, le jeton d&apos;une appli ne marche que
          depuis les serveurs du développeur. Si quelqu&apos;un vole le
          jeton et essaie de l&apos;utiliser depuis un autre ordinateur,
          Shopify refuse. Sans elle, un jeton volé marche de n&apos;importe
          où. Shopify a voulu ce verrou en place avant le temps des Fêtes
          — la période la plus occupée de l&apos;année pour les boutiques.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Quinze jours, c&apos;est court — surtout pour les petits
            développeurs, les applis abandonnées et les applis dont le
            développeur n&apos;a pas vu l&apos;avis. Beaucoup ont
            simplement manqué le délai.
          </li>
          <li>
            Une appli retirée n&apos;est pas une appli piratée. La plupart
            ont juste manqué un réglage de sécurité. Et Shopify la remet
            en ligne automatiquement dès que son développeur ajoute sa
            liste d&apos;IP — plusieurs centaines sont déjà revenues.
          </li>
          <li>
            Il y a une deuxième échéance dans le même dossier : les jetons
            hors ligne sans expiration doivent être remplacés par des
            jetons qui expirent. Les applis qui n&apos;ont pas migré sont
            retirées de l&apos;App Store dès le 1er janvier 2027. Et les
            applis personnalisées installées sur des boutiques qui
            n&apos;appartiennent pas au développeur doivent avoir leur
            liste d&apos;IP pour leurs installations existantes dès le
            1er janvier 2027 aussi.
          </li>
          <li>
            Et maintenant, Shopify te montre la sécurité de chaque appli
            dans ton admin, sous Paramètres &gt; Applis : jetons qui
            expirent, liste d&apos;IP. Les applis non conformes y sont
            signalées depuis le 20 novembre. Tu peux voir le problème —
            si tu sais où regarder.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;annonce officielle de Shopify — avec le calendrier complet
          des échéances — est sur le forum des développeurs. C&apos;est la
          source à garder sous la main.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://community.shopify.dev/t/app-security-updates-ip-allowlist-is-now-required/39445"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir l&apos;annonce de Shopify sur les listes d&apos;IP →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié. C&apos;est
          l&apos;annonce officielle de Shopify, avec les dates et les
          conséquences pour chaque échéance.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Ouvre ton admin Shopify, va dans Paramètres &gt; Applis, et
            regarde si Shopify signale des applis. Les applis sans liste
            d&apos;IP y sont marquées depuis le 20 novembre. C&apos;est
            le premier endroit où regarder — et ça prend deux minutes.
          </li>
          <li>
            Vérifie si tes applis installées ont encore leur page sur
            l&apos;App Store. Cherche chaque appli par son nom dans la
            boutique : si sa page a disparu, l&apos;appli a été retirée.
            Fais la liste de celles qui ont disparu.
          </li>
          <li>
            Commence par les vieilles applis utilitaires — celles que tu
            as installées il y a longtemps et que tu ne regardes plus :
            avis clients, livraison, ventes additionnelles,
            synchronisation d&apos;inventaire. Ce sont elles qui
            disparaissent le plus souvent sans bruit, parce que personne
            ne les surveille.
          </li>
          <li>
            Pour chaque appli retirée, écris à son développeur : il peut
            la faire revenir en ajoutant sa liste d&apos;IP, et Shopify
            la remet en ligne automatiquement. Si le développeur ne
            répond pas ou ne veut pas le faire, trouve une remplaçante —
            et teste-la avant avril, pas pendant la haute saison.
          </li>
          <li>
            Note les dates dans ton calendrier, parce qu&apos;il y en a
            quatre : 1er janvier 2027 (les jetons sans expiration sont
            retirés, et les applis personnalisées doivent avoir leur
            liste d&apos;IP), 15 janvier 2027 (avertissements dans ton
            admin), 1er avril 2027 (les requêtes des applis non
            conformes sont rejetées — elles arrêtent de marcher). Et
            suis le journal des changements développeur de Shopify pour
            les prochaines échéances.
          </li>
          <li>
            Fais l&apos;inventaire de ce que tu utilises pour vrai. La
            plupart des boutiques découvrent des applis oubliées qu&apos;elles
            payent encore. Une appli que tu n&apos;utilises plus, c&apos;est
            un abonnement à annuler — et une chose de moins à vérifier.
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
          La bonne nouvelle, c&apos;est que rien ne casse tout de suite :
          tes applis installées marchent jusqu&apos;au 1er avril 2027, et
          Shopify remet une appli en ligne automatiquement dès que son
          développeur ajoute sa liste d&apos;IP. Plusieurs centaines
          d&apos;applis sont déjà revenues comme ça. Le vrai travail,
          c&apos;est l&apos;audit : savoir quelles applis tu as, lesquelles
          sont signalées, et lesquelles tu utilises pour vrai.
        </p>
        <p className="text-lg text-zinc-300">
          L&apos;autre leçon du fil : les propriétaires qui ont vérifié
          leurs applis en novembre ont eu quatre mois devant eux. Ceux
          qui attendent l&apos;avertissement du 15 janvier n&apos;en
          auront plus que deux et demi — et ceux qui attendent le 1er
          avril n&apos;en auront plus du tout.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de croire que « retirée de la boutique
          » veut dire « retirée de ma boutique ». Tes applis installées
          marchent encore — jusqu&apos;au 1er avril. La deuxième erreur,
          c&apos;est d&apos;attendre l&apos;avertissement de janvier pour
          agir : à ce moment-là, il te restera moins de trois mois pour
          trouver et tester une remplaçante. Et la troisième, c&apos;est
          de croire tout ce qui circule dans le fil : une affirmation sur
          une faille de sécurité liée à une grosse appli y est contestée
          par d&apos;autres commentaires, et elle n&apos;a pas été
          vérifiée — on ne l&apos;a pas reprise ici.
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
              href="/EMPIREBUSINESS/copilot-modifie-fichiers"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Copilot peut modifier tes fichiers sans te le demander →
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
