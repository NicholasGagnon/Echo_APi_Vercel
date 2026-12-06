/*
  INFO PAGE — EMPIRE BUSINESS (vague 6, post #19)
  Page : /EMPIREBUSINESS/copilot-modifie-fichiers
  URL : https://echosai.ca/EMPIREBUSINESS/copilot-modifie-fichiers
  Titre : Copilot peut modifier tes fichiers sans te le demander — voici comment l'empêcher de toucher à tes documents
  Preuves Reddit (lecture directe dans le navigateur par Carte, agent principal, 2 déc. 2026 au matin ;
  le sous-agent qui a construit le lot n'a pas pu relire Reddit — domaine bloqué pour browser.open dans sa session) :
  - Fil : r/sysadmin, u/Creddahornis, 27 nov. 2026, 1 256 votes, 131 commentaires —
    https://old.reddit.com/r/sysadmin/comments/1y6udce/psa_microsoft_quietly_made_copilot_agentic_in/
    Microsoft a migré les fonctions Copilot payantes (Cowork) dans le Copilot de base en nov. 2026
    (Message Centre MC1530611, MC1536062) sans le marquer « Admin Impact » ; les utilisateurs
    Business Premium + Copilot peuvent modifier des fichiers OneDrive/SharePoint par simple phrase,
    sans confirmation ni nom de fichier, fonctions pré-activées malgré Cowork/agents désactivés ;
    pas de bascule admin pour l'empêcher, l'auteur a désactivé Work IQ au niveau licence.
    ⚠️ PRUDENCE : l'absence de confirmation est contestée dans le fil (version gratuite = pas
    d'accès automatique aux fichiers) — l'article présente l'incident rapporté par l'auteur +
    les vérifications à faire, pas un fait établi de Microsoft.
  Vérifications indépendantes (recherche web, 2 déc. 2026) :
  - Microsoft, blogue Copilot, 9 oct. 2026 (« Introducing Office in the new Microsoft Copilot
    app », https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-office-in-the-new-microsoft-copilot-app/4561230) :
    Word, Excel et PowerPoint intégrés dans l'appli Copilot — créer, modifier et collaborer sans
    quitter Copilot, changements synchronisés avec les applis Office ; les fichiers créés sont
    enregistrés dans OneDrive.
  - Microsoft, « What's New in Microsoft Copilot | November 2026 » (Tech Community) : Office in
    Copilot intègre la modification complète de Word, Excel et PowerPoint dans l'appli Copilot ;
    déployé en novembre 2026.
  - TechRepublic, 17 nov. 2026 : disponibilité générale d'Office in Copilot annoncée le 17 nov.
    2026 ; MC1530611 visait une fin de déploiement mondial à la mi-novembre, version différée
    début décembre ; MC1536062 retire les agents Word, Excel et PowerPoint autonomes de
    mi-novembre à fin décembre 2026 ; une licence Copilot payante est requise.
  - PreCloud (analyse admin, 30 nov. 2026,
    https://precloud.us/blog/mc1530611-copilot-edits-sharepoint-onedrive-files-agents-disabled) :
    MC1530611 (publié 29 oct., mis à jour 10 nov.) place la modification Word/Excel/PowerPoint
    dans Copilot ; MC1536062 (publié 3 nov.) retire les agents Office autonomes ; les deux sont
    marqués « aucune action admin requise » et MC1530611 n'est pas marqué « Admin Impact » ;
    Copilot agit avec les permissions de l'utilisateur connecté — tout ce que l'utilisateur peut
    modifier, Copilot peut le modifier quand on le lui demande.
  - Windows Forum / Neowin (reprise du fil Reddit) : l'administrateur rapporte que des utilisateurs
    Business Premium avec licence Copilot modifient des fichiers OneDrive/SharePoint par simple
    phrase, sans nom de fichier ni confirmation, malgré Cowork/agents désactivés, approbation
    automatique désactivée et facturation à l'usage non configurée ; il n'a trouvé aucun réglage
    admin pour l'empêcher et a désactivé Work IQ au niveau licence. Les deux sources précisent
    que c'est le rapport d'un seul administrateur, pas encore reproduit indépendamment.
  Affiliation : AUCUNE (réglages admin Microsoft — il n'y a rien à acheter).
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
    "Copilot peut modifier tes fichiers sans te le demander — voici comment l'empêcher de toucher à tes documents | EMPIRE BUSINESS",
  description:
    "Tu demandes à Copilot de corriger un mot dans ton Word. Il peut réécrire ton fichier OneDrive — sans te demander, sans te dire lequel. Voici comment l'empêcher de toucher à tes documents.",
  openGraph: {
    title:
      "Copilot peut modifier tes fichiers sans te le demander — voici comment l'empêcher de toucher à tes documents",
    description:
      "Tu demandes à Copilot de corriger un mot dans ton Word. Il peut réécrire ton fichier OneDrive — sans te demander, sans te dire lequel. Voici comment l'empêcher de toucher à tes documents.",
    url: "https://echosai.ca/EMPIREBUSINESS/copilot-modifie-fichiers",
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
    title: "Copilot peut modifier tes fichiers sans te le demander — voici comment l'empêcher de toucher à tes documents",
    description: "Tu demandes à Copilot de corriger un mot dans ton Word. Il peut réécrire ton fichier OneDrive — sans te demander, sans te dire lequel. Voici comment l'empêcher de toucher à tes documents.",
    images: ["https://echosai.ca/spotted-entreprise-fond.png"],
  },
};

export default function CopilotModifieFichiers() {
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
            19. Copilot — fichiers
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Copilot peut modifier tes fichiers sans te le demander — voici
            comment l&apos;empêcher de toucher à tes documents
          </h1>
          <p className="text-lg text-zinc-200">
            Tu demandes à Copilot de corriger un mot dans ton Word. Il peut
            réécrire ton fichier OneDrive — sans te demander, sans te dire
            lequel. Voici comment l&apos;empêcher de toucher à tes
            documents.
          </p>
        </div>
      </section>

      {/* LE PROBLÈME */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Le problème</h2>
        <p className="text-lg text-zinc-300">
          Le 27 novembre 2026, un administrateur informatique a publié un
          avertissement sur Reddit — et le fil a explosé : 1 256 votes, 131
          commentaires, repris par des sites d&apos;actualité techno. Son
          histoire est simple à comprendre, et c&apos;est pour ça qu&apos;elle
          fait peur.
        </p>
        <p className="text-lg text-zinc-300">
          Dans son entreprise, des employés avec un abonnement Business
          Premium et une licence Copilot peuvent modifier des fichiers
          OneDrive et SharePoint en écrivant une simple phrase à Copilot.
          Pas besoin de nommer le fichier. Pas de confirmation demandée.
          Copilot trouve le fichier et le modifie. Et l&apos;administrateur
          dit que les modifications ne sont pas toujours bonnes — des
          changements de qualité douteuse, sur des documents d&apos;entreprise
          importants.
        </p>
        <p className="text-lg text-zinc-300">
          Le plus inquiétant, c&apos;est ce qu&apos;il avait déjà essayé.
          Les fonctions Cowork et les agents de code étaient désactivés
          dans son centre d&apos;admin. L&apos;approbation automatique
          des actions de Copilot était désactivée. La facturation à
          l&apos;usage n&apos;était même pas configurée. Et malgré tout
          ça, Copilot modifiait des fichiers. Il a cherché un réglage
          admin pour l&apos;empêcher — il n&apos;en a pas trouvé. Sa
          solution de dernier recours : désactiver Work IQ au niveau de
          la licence, en attendant mieux.
        </p>
        <p className="text-lg text-zinc-300">
          On va être honnêtes avec toi : c&apos;est le rapport d&apos;un
          seul administrateur. Il n&apos;a pas publié de fichiers de test
          ni de méthode que d&apos;autres peuvent reproduire, et son
          histoire n&apos;a pas été vérifiée indépendamment. Dans le fil,
          certains contestent même l&apos;absence de confirmation — la
          version gratuite de Copilot, elle, n&apos;a pas d&apos;accès
          automatique à tes fichiers. Mais Microsoft confirme le
          changement de fond : en novembre 2026, la modification de
          fichiers Word, Excel et PowerPoint est entrée dans le Copilot
          de base. La question n&apos;est donc pas « est-ce que Copilot
          peut modifier des fichiers », mais « est-ce que le tien le fait
          déjà, sans que tu le saches ».
        </p>
      </section>
      <AdSlot slot="6937883678" />

      {/* POURQUOI ÇA ARRIVE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          Pourquoi ça arrive
        </h2>
        <p className="text-lg text-zinc-300">
          En novembre 2026, Microsoft a fait deux changements qui se
          ressemblent, et c&apos;est leur combinaison qui crée le problème.
          Le premier (Message Centre MC1530611, « Office in Copilot »)
          met Word, Excel et PowerPoint directement dans l&apos;appli
          Copilot : tu peux créer, modifier et collaborer sur des fichiers
          sans quitter Copilot, et les changements se synchronisent avec
          les applis Office. Le deuxième (MC1536062) retire les agents
          Word, Excel et PowerPoint autonomes — ceux qu&apos;on pouvait
          désactiver un par un.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-zinc-300">
          <li>
            Le déploiement a visé la mi-novembre 2026 pour la plupart des
            organisations, et début décembre pour les versions différées.
            Les agents autonomes disparaissent entre la mi-novembre et la
            fin décembre. Si ton entreprise est sur la version différée,
            ça peut arriver chez toi en décembre — sans que personne
            n&apos;ait rien demandé.
          </li>
          <li>
            Les deux avis Microsoft sont marqués « aucune action admin
            requise ». Et le premier n&apos;est pas marqué « Admin
            Impact » — l&apos;étiquette que les administrateurs
            surveillent pour repérer les changements qui les touchent.
            Un admin qui filtre son Message Centre sur cette étiquette
            n&apos;a jamais vu passer le changement.
          </li>
          <li>
            Le point clé, c&apos;est où vit la modification maintenant.
            Avant, elle vivait dans les agents — et les réglages
            d&apos;agents la contrôlaient. Maintenant, elle vit dans le
            Chat de Copilot — et les réglages d&apos;agents ne la
            contrôlent plus. Désactiver Cowork, c&apos;est comme barrer
            la porte d&apos;en avant pendant que la porte d&apos;en
            arrière est ouverte.
          </li>
          <li>
            Et Copilot agit avec les permissions de la personne
            connectée. Tout ce qu&apos;un employé peut modifier, Copilot
            peut le modifier quand on le lui demande. Le problème n&apos;est
            pas que Copilot a trop de droits — c&apos;est qu&apos;il a
            exactement les droits de tes employés, et qu&apos;il les
            utilise sur une simple phrase.
          </li>
        </ul>
      </section>

      {/* VOICI COMMENT FAIRE */}
      <section className="bg-black rounded-2xl p-6 sm:p-10 border border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-2xl font-extrabold text-white">
          Voici comment faire
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;annonce officielle de Microsoft — « Office in Copilot » —
          explique ce qui a changé et comment ça marche. C&apos;est la
          référence à garder.
        </p>
        <p className="text-lg text-zinc-300">
          <a
            href="https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-office-in-the-new-microsoft-copilot-app/4561230"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8112D] font-semibold hover:underline"
          >
            Voir l&apos;annonce de Microsoft sur Office in Copilot →
          </a>
        </p>
        <p className="text-base text-zinc-500">
          Ce lien n&apos;est pas un lien affilié. C&apos;est
          l&apos;annonce officielle de Microsoft qui décrit la fonction.
        </p>
        <ol className="list-decimal pl-6 space-y-3 text-lg text-zinc-300">
          <li>
            Vérifie d&apos;abord si ça te touche — ne suppose pas. Prends
            un utilisateur de test avec une licence Copilot, désactive
            les agents comme en production, et demande à Copilot de
            modifier un document dans une bibliothèque de test. Si ça
            modifie, tu es concerné. Si ça ne modifie rien, note quand
            même la date : la version différée arrive début décembre.
          </li>
          <li>
            Désactive les plans de service Copilot au niveau de la
            licence, dans ton centre d&apos;admin Microsoft 365 :
            M365_COPILOT_APPS, M365_COPILOT_SHAREPOINT,
            M365_COPILOT_TEAMS, GRAPH_CONNECTORS_COPILOT et
            COPILOT_STUDIO_IN_COPILOT_FOR_M365. Ce sont les interrupteurs
            qui existent — même s&apos;ils ne couvrent pas la modification
            dans le Chat, ils réduisent ce que Copilot peut toucher.
          </li>
          <li>
            Protège tes bibliothèques : active l&apos;historique des
            versions et la rétention sur OneDrive et SharePoint. Chaque
            modification reste annulable — si Copilot change un fichier,
            tu peux revenir en arrière en deux clics.
          </li>
          <li>
            Surveille ce qui se passe : cherche dans le journal
            d&apos;audit unifié (Purview) les modifications de fichiers
            et les interactions Copilot. Les modifications de Copilot
            apparaissent sous le nom de l&apos;utilisateur dans
            l&apos;historique des versions — le journal d&apos;audit te
            permet de relier un changement à une session Copilot, avec
            l&apos;heure et la personne.
          </li>
          <li>
            Restreins ce que Copilot peut trouver : active Restricted
            Content Discovery pour limiter les fichiers que Copilot peut
            découvrir et utiliser.
          </li>
          <li>
            Dernier recours — celui de l&apos;administrateur du fil :
            désactiver Work IQ au niveau de la licence. Ça coupe
            l&apos;écriture de Copilot, mais ça coupe aussi une partie
            de son utilité en lecture. C&apos;est un pansement, pas une
            solution : garde Copilot utile en lecture, sans lui laisser
            le droit d&apos;écrire.
          </li>
          <li>
            Préviens ton monde. Dis à tes employés et à ton helpdesk que
            « demander à Copilot » peut maintenant modifier un fichier —
            et que les vieilles instructions qui disent d&apos;ouvrir
            l&apos;agent
            Word ou de mentionner @PowerPoint ne marchent plus : ces
            agents disparaissent, et les vieux fils de discussion qui les
            utilisaient ne peuvent plus continuer.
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
          La méthode qui marche, c&apos;est le test d&apos;abord. Au lieu
          de supposer que tes réglages protègent tes fichiers, tu prends
          un utilisateur de test, tu reproduis ta configuration de
          production, et tu demandes à Copilot de modifier un document
          de test. En cinq minutes, tu sais si tu es concerné — et tu
          sais exactement quoi désactiver.
        </p>
        <p className="text-lg text-zinc-300">
          L&apos;autre chose qui marche, c&apos;est l&apos;historique des
          versions. Les modifications de Copilot apparaissent sous le nom
          de l&apos;utilisateur dans l&apos;historique — donc un fichier
          modifié par erreur se retrouve en deux clics. Mais seulement si
          l&apos;historique des versions est activé sur la bibliothèque.
          Sans lui, une mauvaise modification peut être définitive.
        </p>
      </section>

      {/* L’ERREUR À ÉVITER */}
      <section className="bg-[#E8112D]/10 rounded-2xl p-6 sm:p-10 border border-[#E8112D]/40 shadow-sm space-y-4">
        <h2 className="text-2xl font-extrabold text-white">
          L&apos;erreur à éviter
        </h2>
        <p className="text-lg text-zinc-300">
          L&apos;erreur, c&apos;est de croire que « agents désactivés »
          veut dire « Copilot ne peut pas modifier ». La modification vit
          maintenant dans le Chat, pas dans les agents — tes interrupteurs
          d&apos;agents ne la contrôlent plus. La deuxième erreur,
          c&apos;est de filtrer ton Message Centre sur « Admin Impact »
          seulement : ce changement-ci n&apos;avait pas cette étiquette.
          Et la troisième, c&apos;est de présenter l&apos;histoire comme
          un fait établi de Microsoft : c&apos;est le rapport d&apos;un
          administrateur, pas encore reproduit indépendamment — ce qui
          est établi, c&apos;est que la fonction existe et qu&apos;elle
          est en train d&apos;arriver chez tout le monde.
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
