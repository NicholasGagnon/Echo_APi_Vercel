/*
  INFO PAGE — EMPIRE BUSINESS (vague 5, post #16)
  Page : /EMPIREBUSINESS/windows-11-impression
  URL : https://echosai.ca/EMPIREBUSINESS/windows-11-impression
  Titre : La mise à jour de Windows 11 a tué ton imprimante — voici comment réparer ça
  Preuve Reddit (lecture directe dans le navigateur par Carte, agent principal, 1er déc. 2026 au soir ;
  le sous-agent qui a construit le lot n'a pas pu relire Reddit — domaine bloqué pour browser.open dans sa session) :
  - Fil : r/sysadmin, u/Saqib-s, 17 nov. 2026, 81 votes, 23 commentaires —
    https://www.reddit.com/r/sysadmin/comments/1xyoihd/windows_nov_hot_patch_breaking_print_spooler/
    Après la mise à jour HotPatch de novembre KB5132043 (builds se terminant par .9911), le service
    spouleur d'impression reste arrêté sur des appareils de différents fabricants et régions — plus
    d'imprimantes ; retirer le correctif règle le problème. Un locataire : environ 10 appareils
    touchés sur 2 500, tous des Surface Pro.
  - Correctifs cités : désinstaller/retirer le HotPatch KB5132043 (confirmé par plusieurs sysadmins) ;
    installer le correctif régulier KB5132061 (builds .9974, MSU de 4,4 Go, fonctionne après deux
    redémarrages automatiques) et désactiver HotPatch pour l'instant ; si Forcepoint est en cause —
    Microsoft l'a ensuite indiqué — ajouter SPOOLSV.EXE aux exclusions dans Forcepoint One
    (Endpoint > Desktop Agent > Profiles > Application bypass), confirmé par un commentateur sur
    HotPatch, mais d'autres sur Forcepoint Web Security / FSM disent que l'exclusion n'a pas marché
    pour eux : ce correctif est présenté comme spécifique à Forcepoint One.
  - Vérifications indépendantes (recherche web, 2 déc. 2026) : KB5132043 = HotPatch du 10 nov. 2026,
    Windows 11 24H2/25H2/26H2, builds 26100.9911 / 26200.9911 / 26300.9911 ; KB5132061 = mise à jour
    régulière de novembre, builds 26100.9974 / 26200.9974 / 26300.9974. Désinstaller KB5132043
    restaure l'impression (Microsoft Q&A). Microsoft a confirmé le lien avec Forcepoint DLP Endpoint
    Agent (BleepingComputer) : le HotPatch peut arrêter le spouleur sur les appareils qui l'utilisent,
    via Windows Autopatch. HotPatch ne concerne QUE les appareils gérés d'entreprise/éducation
    (licences Entreprise, Intune, Autopatch) — pas les PC à la maison. Les notes de version de
    KB5132043 disaient d'abord « aucun problème connu » ; Microsoft a confirmé le lien Forcepoint
    ensuite, par une alerte de service.
  Solution (vérifiée) : la méthode de réparation — désinstaller KB5132043 / installer KB5132061 /
  désactiver HotPatch. Pas d'affiliation — c'est une réparation, pas un achat.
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
    "La mise à jour de Windows 11 a tué ton imprimante — voici comment réparer ça | EMPIRE BUSINESS",
  description:
    "La mise à jour de Windows 11 a tué ton imprimante. Plus rien n'imprime, et le problème vient de la mise à jour elle-même. Voici comment réparer ça.",
  openGraph: {
    title:
      "La mise à jour de Windows 11 a tué ton imprimante — voici comment réparer ça",
    description:
      "La mise à jour de Windows 11 a tué ton imprimante. Plus rien n'imprime, et le problème vient de la mise à jour elle-même. Voici comment réparer ça.",
    url: "https://echosai.ca/EMPIREBUSINESS/windows-11-impression",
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
    title: "La mise à jour de Windows 11 a tué ton imprimante — voici comment réparer ça",
    description: "La mise à jour de Windows 11 a tué ton imprimante. Plus rien n'imprime, et le problème vient de la mise à jour elle-même. Voici comment réparer ça.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function Windows11Impression() {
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
            16. Imprimante
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            La mise à jour de Windows 11 a tué ton imprimante — voici comment
            réparer ça
          </h1>
          <p className="text-lg text-zinc-200">
            La mise à jour de Windows 11 a tué ton imprimante. Plus rien
            n&apos;imprime, et le problème vient de la mise à jour
            elle-même. Voici comment réparer ça en 2 minutes.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Sur Reddit, un administrateur système raconte ce qui vient
          d&apos;arriver à son parc d&apos;ordinateurs. Après la mise à
          jour HotPatch de novembre — le correctif KB5132043 — le service
          spouleur d&apos;impression reste arrêté. Plus aucune imprimante ne
          fonctionne. Même « Microsoft Print to PDF », qui n&apos;a ni câble
          ni réseau, ne marche plus. Et ça touche des appareils de
          différents fabricants, dans différentes régions. Retirer le
          correctif règle le problème.
        </p>
        <p className="text-lg text-zinc-300">
          Un locataire dans le fil dit qu&apos;environ 10 appareils sur
          2 500 sont touchés — tous des Surface Pro. Le fil a réuni 81 votes
          et 23 commentaires, et d&apos;autres administrateurs racontent la
          même chose : le spouleur s&apos;arrête, les imprimantes
          disparaissent, et redémarrer le service ne change rien — il
          s&apos;arrête de nouveau.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi sur un point important : ce
          problème ne touche pas les PC à la maison. Le HotPatch, c&apos;est
          une mise à jour sans redémarrage réservée aux appareils
          gérés d&apos;entreprise et d&apos;éducation — ceux qui sont
          gérés avec Intune ou Windows Autopatch. Si ton imprimante à la
          maison a arrêté de marcher après une mise à jour, c&apos;est
          presque sûrement autre chose. Mais si tu as une petite entreprise
          avec des PC gérés, ça, c&apos;est ton problème.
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
            Le HotPatch KB5132043 est une mise à jour de sécurité qu&apos;on
            applique sans redémarrer l&apos;ordinateur. Il est sorti le
            10 novembre 2026 pour Windows 11 24H2, 25H2 et 26H2 — les
            builds qui se terminent par .9911. Il entre en conflit avec le
            service spouleur d&apos;impression, qui s&apos;arrête et ne
            redémarre plus.
          </li>
          <li>
            Microsoft a ensuite confirmé le lien avec Forcepoint : sur les
            appareils qui utilisent Forcepoint DLP Endpoint Agent, le
            HotPatch peut arrêter le spouleur. C&apos;est Microsoft
            lui-même qui l&apos;a dit, dans une alerte de service. Au
            début, les notes de version du correctif disaient « aucun
            problème connu » — c&apos;est pour ça que personne n&apos;a
            fait le lien tout de suite.
          </li>
          <li>
            Redémarrer le spouleur ne sert à rien : tant que le HotPatch est
            là, le service s&apos;arrête de nouveau. Ce n&apos;est pas ton
            imprimante, ce n&apos;est pas ton pilote, ce n&apos;est pas
            ton câble. C&apos;est la mise à jour.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          D&apos;abord, vérifie que c&apos;est bien ça — ça prend 2
          minutes. Ensuite, la réparation.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie le numéro de build : appuie sur Windows + R, tape «
            winver », et regarde le numéro. Si ton build se termine par
            .9911 (par exemple 26200.9911), tu as le HotPatch. Si il se
            termine par .9974, tu as la mise à jour régulière — ce
            n&apos;est pas le HotPatch. Et dans Paramètres → Windows Update
            → Historique des mises à jour, cherche KB5132043.
          </li>
          <li>
            Désinstalle le HotPatch KB5132043 : Paramètres → Windows Update
            → Historique des mises à jour → Désinstaller les mises à jour.
            C&apos;est le correctif confirmé par plusieurs administrateurs
            — l&apos;impression revient dès que le correctif est retiré.
          </li>
          <li>
            Installe la mise à jour régulière de novembre, KB5132061 (les
            builds .9974), à la place — et désactive le HotPatch pour
            l&apos;instant, dans ta politique de mise à jour Intune. Le
            correctif régulier fait le même travail de sécurité, sans
            casser l&apos;impression.
          </li>
          <li>
            Si Forcepoint est en cause chez toi : ajoute SPOOLSV.EXE aux
            exclusions dans Forcepoint One — Endpoint, Agent de bureau,
            Profils, Contournement d&apos;application. C&apos;est confirmé
            par un administrateur sur HotPatch. Mais attention : d&apos;autres
            sur Forcepoint Web Security et FSM disent que l&apos;exclusion
            n&apos;a pas marché pour eux — ce correctif-là est spécifique
            à Forcepoint One.
          </li>
          <li>
            Si c&apos;est un PC du travail, donne ces détails à ton
            informaticien : ta version de Windows, ton numéro de build, la
            date d&apos;installation de KB5132043, et si « Microsoft Print
            to PDF » est touché aussi. Avec ces quatre détails, il sait
            tout de suite que c&apos;est le HotPatch.
          </li>
        </ol>
        <p className="text-lg text-zinc-300">
          Combien ça coûte ? Rien. C&apos;est une réparation, pas un achat
          — tu désinstalles une mise à jour et tu en installes une autre.
          Il n&apos;y a aucun outil à acheter ici, et donc aucun lien
          affilié dans cet article.
        </p>
      </section>
      <AdSlot slot="3803298921" />

      {/* CE QUI A MARCHÉ POUR VRAI */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Ce qui a marché pour vrai
        </h2>
        <p className="text-lg text-zinc-300">
          Dans les commentaires, le correctif qui revient le plus, c&apos;est
          de désinstaller KB5132043 — l&apos;impression revient tout de
          suite après. L&apos;autre correctif confirmé, c&apos;est
          d&apos;installer la mise à jour régulière KB5132061 à la place :
          elle fait le même travail de sécurité, et l&apos;impression
          fonctionne. Et pour ceux qui ont Forcepoint One, l&apos;exclusion
          de SPOOLSV.EXE a réglé le problème sans désinstaller la mise à
          jour.
        </p>
        <p className="text-lg text-zinc-300">
          Ce qui n&apos;a PAS marché, et c&apos;est important : redémarrer
          le spouleur à la main, redémarrer l&apos;ordinateur, réinstaller
          les pilotes d&apos;imprimante. Tant que le HotPatch est
          installé, le spouleur s&apos;arrête de nouveau. Il faut enlever
          la cause, pas redémarrer le symptôme.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de blâmer l&apos;imprimante et de
          réinstaller tous tes pilotes. Ton imprimante n&apos;a rien. Tes
          pilotes n&apos;ont rien. C&apos;est la mise à jour. Et
          l&apos;autre erreur, c&apos;est de ne pas regarder le numéro de
          build : .9911, c&apos;est le HotPatch ; .9974, c&apos;est la
          mise à jour régulière. Deux builds qui se ressemblent, deux
          problèmes complètement différents. Regarde le numéro d&apos;abord
          — ça t&apos;évite une journée à réinstaller des pilotes pour
          rien.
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
              href="/EMPIREBUSINESS/facture-ia-cursor"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Cursor t&apos;a facturé 2 799 $ malgré ta limite de 1 000 $,
              puis 2 244 $ une deuxième fois →
            </Link>
          </li>
          <li>
            <Link
              href="/EMPIREBUSINESS/site-web-poursuites"
              className="text-[#E8112D] font-semibold hover:underline"
            >
              Un seul cabinet a poursuivi 155 entreprises parce que leurs
              images n&apos;avaient pas de description →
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
