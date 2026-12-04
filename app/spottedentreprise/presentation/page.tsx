import React from "react";
import Link from "next/link";

export default function SpottedEntrepriseHome() {
  return (
    <div className="space-y-6">
      {/* HERO — LE GROS TITRE ET L'ACCROCHE */}
      <section className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Les pièges invisibles qui coûtent cher aux petites entreprises et aux
          travailleurs autonomes
        </h1>
        <div className="space-y-2 text-lg text-slate-700">
          <p>
            Tu payes pour des choses que tu n'utilises plus. L'app la plus
            connue pour retrouver tes abonnements ne marche pas au Canada. Tu
            ne sais pas où passe ton argent chaque mois.
          </p>
          <p className="font-semibold text-slate-900">
            Ici, on te montre le vrai problème — et voici comment le régler.
          </p>
        </div>
        <div>
          <a
            href="#lancement"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-6 py-3 rounded-xl transition"
          >
            Voir les problèmes les plus fréquents
          </a>
        </div>
      </section>

      {/* PREMIER BLOC — LES 3 PROBLÈMES DE LANCEMENT */}
      <section id="lancement" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Commence par ceux-là
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 1. Les abonnements que tu payes dans le vide */}
          <Link
            href="/spottedentreprise/abonnements-payes-dans-le-vide"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                1. Abonnements
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Les abonnements que tu payes dans le vide
              </h3>
              <p className="text-sm text-slate-600">
                Des logiciels et des services que tu ne te sers plus, mais qui
                continuent de sortir de ton compte chaque mois.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment les retrouver →
            </p>
          </Link>

          {/* 2. Netflix, Spotify, le gym... tu les payes encore ? */}
          <Link
            href="/spottedentreprise/abonnements-perso-oublies"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                2. Abonnements perso
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Netflix, Spotify, le gym... tu les payes encore ?
              </h3>
              <p className="text-sm text-slate-600">
                Des abonnements que t'as oubliés, qui passent chaque mois.
                Voici ce que les Canadiens utilisent pour vrai.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici ce que les Canadiens utilisent →
            </p>
          </Link>

          {/* 3. Tu sais pas où passe ton argent chaque mois ? */}
          <Link
            href="/spottedentreprise/ou-passe-ton-argent"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                3. Budget
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Tu sais pas où passe ton argent chaque mois ?
              </h3>
              <p className="text-sm text-slate-600">
                L'argent rentre, l'argent sort, et à la fin du mois, tu sais
                pas où il est passé.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment le suivre →
            </p>
          </Link>
        </div>
      </section>

      {/* DEUXIÈME VAGUE — 3 NOUVEAUX PROBLÈMES (1er déc. 2026) */}
      <section id="suite" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">La suite</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 4. BMO veut 7 000 $ bloqués */}
          <Link
            href="/spottedentreprise/bmo-frais-compte"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                4. Banque
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                BMO veut 7 000 $ bloqués sinon 30,95 $ par mois
              </h3>
              <p className="text-sm text-slate-600">
                À partir du 1er février, ta banque veut plus d'argent bloqué
                à 0 % pour t'éviter des frais.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment garder ton compte gratuit →
            </p>
          </Link>

          {/* 5. Ton gros client vient de passer à Net90 */}
          <Link
            href="/spottedentreprise/facture-net90"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                5. Clients
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton gros client vient de passer à Net90
              </h3>
              <p className="text-sm text-slate-600">
                Ta facture de 60 000 $ attend 60 jours de plus, mais toi tu
                dois payer tes fournisseurs tout de suite.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te faire payer quand même →
            </p>
          </Link>

          {/* 6. Un cabinet a poursuivi 155 sites web */}
          <Link
            href="/spottedentreprise/site-web-poursuites"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                6. Site web
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Un cabinet a poursuivi 155 sites web en 1 an
              </h3>
              <p className="text-sm text-slate-600">
                Toujours les 2 mêmes détails : des images sans description
                et des liens qui ne disent pas où ils mènent.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment vérifier le tien →
            </p>
          </Link>
        </div>
      </section>

      {/* TROISIÈME VAGUE — 4 NOUVEAUX PROBLÈMES (1er déc. 2026) */}
      <section id="vague3" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          La troisième vague
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 7. Ton associé veut vendre sa part */}
          <Link
            href="/spottedentreprise/associe-vendre-sa-part"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                7. Associé
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton associé veut vendre sa part et tu n&apos;as pas
                l&apos;argent pour la racheter
              </h3>
              <p className="text-sm text-slate-600">
                Il veut partir et te vendre sa moitié au prix trouvé sur
                Google. Voici comment ne pas te faire avoir.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment ne pas te faire avoir →
            </p>
          </Link>

          {/* 8. Ton resto ou ton gym a perdu la moitié de ses revenus */}
          <Link
            href="/spottedentreprise/revenus-en-chute"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                8. Revenus
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton resto ou ton gym a perdu la moitié de ses revenus
              </h3>
              <p className="text-sm text-slate-600">
                Ouvert depuis 10 ans, revenus stables jusque-là, -50 % en un
                an.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment trouver pourquoi →
            </p>
          </Link>

          {/* 9. Tu as vendu ton entreprise et les acheteurs ne paient plus */}
          <Link
            href="/spottedentreprise/vente-entreprise-non-payee"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                9. Vente
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Tu as vendu ton entreprise et les acheteurs ne paient plus
              </h3>
              <p className="text-sm text-slate-600">
                Premier versement reçu, puis plus rien — pendant que
                l&apos;entreprise continue de faire de l&apos;argent.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te faire payer →
            </p>
          </Link>

          {/* 10. Tu n'as pas déclaré tes impôts depuis 6 ans */}
          <Link
            href="/spottedentreprise/impots-6-ans-arc"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                10. Impôts
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Tu n&apos;as pas déclaré tes impôts depuis 6 ans
              </h3>
              <p className="text-sm text-slate-600">
                Et là, l&apos;ARC t&apos;envoie une lettre. Il y a une façon
                de t&apos;en sortir.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment t&apos;en sortir →
            </p>
          </Link>
        </div>
      </section>

      {/* QUATRIÈME VAGUE — 3 NOUVEAUX PROBLÈMES (1er déc. 2026) */}
      <section id="vague4" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          La quatrième vague
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 11. Annuler un outil à 300 $ pour le refaire à 8 000 $ */}
          <Link
            href="/spottedentreprise/300-vs-8000-refaire-soi-meme"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                11. Refaire soi-même
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Annuler un outil à 300 $ par mois pour le refaire à 8 000 $
                par mois
              </h3>
              <p className="text-sm text-slate-600">
                Ton client annule, embauche un développeur, 3 mois plus tard
                la copie est pire que l&apos;original.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment calculer le vrai prix →
            </p>
          </Link>

          {/* 12. Ton client a reçu sa commande et la banque a repris tes 2 400 $ */}
          <Link
            href="/spottedentreprise/chargeback-preuve-livraison"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                12. Chargeback
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton client a reçu sa commande et la banque a repris tes
                2 400 $
              </h3>
              <p className="text-sm text-slate-600">
                Il a signé pour la livraison, tu as les photos et son texto —
                et la banque a quand même repris ton argent.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te protéger →
            </p>
          </Link>

          {/* 13. QuickBooks te coûte 110 $ par mois, la 6e personne te fait passer à 220 $ */}
          <Link
            href="/spottedentreprise/quickbooks-plan-trop-cher"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                13. QuickBooks
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                QuickBooks te coûte 110 $ par mois, la 6e personne te fait
                passer à 220 $
              </h3>
              <p className="text-sm text-slate-600">
                Beaucoup de monde paye le gros plan sans utiliser ce
                qu&apos;il offre.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment vérifier →
            </p>
          </Link>
        </div>
      </section>

      {/* CINQUIÈME VAGUE — 3 NOUVEAUX PROBLÈMES (1er déc. 2026) */}
      <section id="vague5" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          La cinquième vague
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 14. Ton commerce est #1 sur Google, mais ChatGPT ne connaît même pas ton nom */}
          <Link
            href="/spottedentreprise/invisible-chatgpt"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                14. Invisible dans ChatGPT
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton commerce est #1 sur Google, mais ChatGPT ne connaît même
                pas ton nom
              </h3>
              <p className="text-sm text-slate-600">
                44 commerces sur 50 sont invisibles pour les IA — même ceux
                qui sont premiers sur Google.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment te faire voir par les IA →
            </p>
          </Link>

          {/* 15. Cursor t'a facturé 2 799 $ malgré ta limite de 1 000 $, puis 2 244 $ une deuxième fois */}
          <Link
            href="/spottedentreprise/facture-ia-cursor"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                15. Facture IA
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Cursor t&apos;a facturé 2 799 $ malgré ta limite de 1 000 $,
                puis 2 244 $ une deuxième fois
              </h3>
              <p className="text-sm text-slate-600">
                Il t&apos;a remboursé 1 799 $... puis il t&apos;a facturé
                2 244 $ une deuxième fois, pour la même utilisation.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment ne plus jamais te faire avoir →
            </p>
          </Link>

          {/* 16. La mise à jour de Windows 11 a tué ton imprimante */}
          <Link
            href="/spottedentreprise/windows-11-impression"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                16. Imprimante
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                La mise à jour de Windows 11 a tué ton imprimante
              </h3>
              <p className="text-sm text-slate-600">
                Plus rien n&apos;imprime, et le problème vient de la mise à
                jour elle-même.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment réparer ça →
            </p>
          </Link>
        </div>
      </section>

      {/* SIXIÈME VAGUE — 3 NOUVEAUX PROBLÈMES (2 déc. 2026) */}
      <section id="vague6" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          La sixième vague
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 17. Wealthsimple coupe tes intérêts de moitié et met fin à tes récompenses */}
          <Link
            href="/spottedentreprise/wealthsimple-fin-recompenses"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                17. Wealthsimple
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Wealthsimple coupe tes intérêts de moitié et met fin à tes
                récompenses
              </h3>
              <p className="text-sm text-slate-600">
                Ta paie passe de 2,25 % à 1 % — et tes récompenses
                disparaissent en janvier.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment récupérer ce qui te revient →
            </p>
          </Link>

          {/* 18. Shopify a retiré 3 800 applis en une nuit */}
          <Link
            href="/spottedentreprise/shopify-3800-applis-retirees"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                18. Shopify
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Shopify a retiré 3 800 applis en une nuit
              </h3>
              <p className="text-sm text-slate-600">
                La tienne peut disparaître sans que tu aies rien fait — et
                elle arrête de marcher le 1er avril.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment vérifier les tiennes →
            </p>
          </Link>

          {/* 19. Copilot peut modifier tes fichiers sans te le demander */}
          <Link
            href="/spottedentreprise/copilot-modifie-fichiers"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                19. Copilot
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Copilot peut modifier tes fichiers sans te le demander
              </h3>
              <p className="text-sm text-slate-600">
                Tu lui demandes de relire. Il modifie — sans te demander,
                sans te dire lequel.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment l&apos;empêcher →
            </p>
          </Link>
        </div>
      </section>

      {/* SEPTIÈME VAGUE — 1 NOUVEAU PROBLÈME (4 déc. 2026) */}
      <section id="vague7" className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          La septième vague
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {/* 20. Microsoft veut breveter une IA qui réécrit les paroles en direct */}
          <Link
            href="/spottedentreprise/microsoft-ia-reecrit-direct"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                20. Microsoft
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Microsoft veut breveter une IA qui réécrit les paroles en
                direct
              </h3>
              <p className="text-sm text-slate-600">
                Même les vidéos en direct pourront mentir — et les lèvres
                suivront.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment repérer une vidéo truquée →
            </p>
          </Link>

          {/* 21. 2 avis Google après 40 ans d'entreprise */}
          <Link
            href="/spottedentreprise/avis-google-2-avis-40-ans"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                21. Avis Google
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                2 avis Google après 40 ans d&apos;entreprise
              </h3>
              <p className="text-sm text-slate-600">
                Ton concurrent en a 200. Le client choisit lui.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment récolter des avis →
            </p>
          </Link>

          {/* 22. GoDaddy a changé ton plan SSL sans te le dire */}
          <Link
            href="/spottedentreprise/godaddy-ssl-change-silencieux"
            className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-amber-400 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
                22. GoDaddy
              </span>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Ton site est hors ligne — et tu n&apos;as rien touché
              </h3>
              <p className="text-sm text-slate-600">
                Ton hébergeur a changé ton plan SSL sans te le dire.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-amber-600">
              Voici comment le remettre en ligne →
            </p>
          </Link>
        </div>
      </section>

      {/* DEUXIÈME BLOC — PROBLÈMES D'AFFAIRES */}
      <section
        id="affaires"
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
      >
        <h2 className="text-xl font-extrabold text-slate-900">
          Problèmes d'affaires
        </h2>
        <p className="text-slate-700">
          Abonnements, logiciels, frais, paiements, clients : tout ce qui te
          coûte de l'argent sans que tu t'en rendes compte, et voici
          comment régler ça un problème à la fois.
        </p>
      </section>

      {/* TROISIÈME BLOC — VIE QUOTIDIENNE */}
      <section
        id="quotidien"
        className="bg-white rounded-xl border border-slate-200 p-6 space-y-2"
      >
        <h2 className="text-xl font-extrabold text-slate-900">
          Vie quotidienne
        </h2>
        <p className="text-slate-700">
          Des questions simples, des réponses claires. Pas de blabla, juste ce
          qu'il faut savoir.
        </p>
      </section>

      {/* EN BAS DE LA PAGE — C'EST QUOI CE SITE */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <h2 className="text-xl font-extrabold">
          C'est quoi, Spotted Entreprise ?
        </h2>
        <p className="text-slate-300">
          On trouve de vrais problèmes dont les vraies entreprises parlent. On
          cherche la vraie cause. Et on t'explique, en mots simples, voici
          comment régler ça.
        </p>
        <p className="font-semibold text-amber-400">
          Un nouveau problème, une solution claire. C'est tout.
        </p>
      </section>
    </div>
  );
}