export interface Book {
  id: string;
  slug: string;
  langue: "fr" | "en";
  titre: string;
  auteur: string;
  categorie: string;
  pages: number;
  imageCouverture: string;
  epubUrl: string;
  badge?: string;
  themes: string[];
  description: string;
}

export const CATALOGUE_LIVRES: Book[] = [
  // =========================================================================
  // 🇫🇷 OUVRAGES EN FRANÇAIS
  // =========================================================================
  {
    id: "le-monde-des-bebes-fr",
    slug: "le-monde-des-bebes",
    langue: "fr",
    titre: "Le Monde des Bébés",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique & Fantastique",
    pages: 250,
    imageCouverture: "/livres/Le monde des bébés.png",
    epubUrl: "/livres/le-monde-des-bebes-fr.epub",
    badge: "NOUVEAUTÉ",
    themes: ["secret de l'enfance", "conscience cachée", "thriller psychologique", "mystère familial"],
    description: `Et si le silence des nouveau-nés n'était pas de l'innocence, mais une attente ? Avant d'apprendre nos mots et nos règles, ils observent, comprennent et partagent un monde invisible auquel les adultes n'ont plus accès. Une plongée troublante et fascinante dans les secrets de la petite enfance.`,
  },
  {
    id: "alcatraz-fr",
    slug: "la-cite-dalcatraz",
    langue: "fr",
    titre: "La Cité d'Alcatraz",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller & Suspense Romantique",
    pages: 260,
    imageCouverture: "/livres/La Cite d'Alcatraz.jpg",
    epubUrl: "/livres/la-cite-dalcatraz-4501623.epub",
    badge: "NOUVEAUTÉ",
    themes: ["dark romance mafia", "captivité", "huis clos Alcatraz", "cartel", "Jack Lansky", "suspense romantique"],
    description: `Drapée dans une robe de satin émeraude froissée par les fers, Sina n'a rien d'une proie docile.
Arrachée brutalement à sa vie sur le continent pour être jetée au fond d'un convoi clandestin, elle refuse catégoriquement de courber l'échine devant ses ravisseurs. Débarquée dans les entrailles d’une forteresse où les faibles sont brisés sans remords, elle découvre un univers régenté par le crime et l'opulence. Face aux fusils d'assaut, aux sentinelles armées et à l'autorité écrasante de Jack Lansky, Sina n'offre ni larmes ni supplications. Elle lui oppose un mépris tranchant, un aplomb insolent et un courage viscéral qui déstabilisent l'ordre établi. Entre ce maître des lieux calculateur et cette captive blessée mais indomptable, le choc est immédiat, brutal… et d'une intensité fiévreuse que ni l'un ni l'autre ne parvient à étouffer.
Car sur Alcatraz, rocher imprenable où la moindre faiblesse équivaut à un arrêt de mort, Jack règne en prédateur absolu. Formé dès l'enfance dans le sang et la survie, il gère son domaine d’une main de fer, ne tolérant aucune insoumission. Froid, méthodique et détaché de toute humanité, il ne voit en ses captives que des cargaisons à négocier au prix fort. Pourtant, devant la flamme farouche de cette femme qui ose le défier les yeux dans les yeux sous son propre toit, son masque d'airain commence à se fissurer.
Au même moment, les faux-semblants s’effondrent sur la colline. La corruption ronge le Conseil mafieux, les détournements de fonds éclatent au grand jour et les familles rivales s'apprêtent à plonger la cité dans une guerre totale. Pris en étau entre la cupidité des patriarches et ses propres règles d'honneur, Jack réalise que cette captive enragée pourrait bien être son alliée la plus redoutable. Mais dans un milieu sauvage où chaque vie se monnaie et où l'affection se paie en cadavres, succomber à la passion devient le plus fatal des pièges.
Pouvoir absolu, manipulation, tension charnelle explosive et haine viscérale : bienvenue dans l'antichambre du cartel.`,
  },
  {
    id: "cloue-fr",
    slug: "cloue",
    langue: "fr",
    titre: "Cloué",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique & Horreur",
    pages: 245,
    imageCouverture: "/livres/cloué.png",
    epubUrl: "/livres/Cloue-fr-v4.epub",
    badge: "NOUVEAUTÉ",
    themes: ["thriller psychologique", "séquestration", "huis clos", "suspense sombre", "survie extrême"],
    description: `Piégé dans l'obscurité, privé de tout recours, un homme découvre que la véritable terreur ne vient pas des murs qui l'enferment, mais de l'esprit méthodique qui orchestre son supplice. Une plongée viscérale dans la survie, la douleur et les secrets enfouis qui finissent toujours par réclamer leur dû.`,
  },
  {
    id: "homme-sans-faille-fr",
    slug: "lhomme-sans-faille",
    langue: "fr",
    titre: "L'Homme sans faille",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 255,
    imageCouverture: "/livres/L'Homme Sans faille.png",
    epubUrl: "/livres/L-homme-sans-faille-fr-compresse.epub",
    badge: "NOUVEAUTÉ",
    themes: ["manipulateur parfait", "double vie", "thriller domestique", "paranoïa", "suspense psychologique"],
    description: `Irréprochable aux yeux de tous, méthodique dans chacun de ses gestes, il ne laisse jamais rien au hasard. Mais derrière la façade lisse de l'homme idéal se cache une mécanique implacable où la moindre fissure peut déclencher l'irréparable.`,
  },
  {
    id: "la-proposition",
    slug: "la-proposition",
    langue: "fr",
    titre: "La Proposition",
    auteur: "Nicholas Gagnon",
    categorie: "Roman & Suspense",
    pages: 240,
    imageCouverture: "/livres/La proposition.jpg",
    epubUrl: "/livres/la-proposition.epub",
    badge: "NOUVEAUTÉ",
    themes: ["100 millions de dollars", "dilemme moral", "meurtre sur commande", "culpabilité", "thriller psychologique"],
    description: `COMBIEN VAUT UNE VIE HUMAINE ?
Cent millions de dollars.
De quoi effacer une vie de dettes. De quoi acheter tous les rêves qu'ils ont dû abandonner. De quoi rendre presque raisonnable une décision qui ne devrait jamais l'être.

Noah et Léa sont un couple ordinaire. Ils travaillent, comptent leurs dépenses et rêvent d'un avenir meilleur. Jusqu'au jour où un homme immensément riche leur propose une somme qui dépasse tout ce qu'ils auraient pu imaginer.
La condition est simple : tuer une femme innocente. Une mère de deux enfants.
Pas de corps à faire disparaître. Pas de traces à effacer. Leur mystérieux bienfaiteur se chargera de tout.
Il ne leur reste qu'à accepter.

Au début, ce n'est qu'une proposition. Une pensée qu'ils peuvent repousser. Une tentation qu'ils se persuadent de maîtriser. Ils peuvent encore renoncer. Ils peuvent encore prétendre qu'ils sont les mêmes qu'avant.
Mais à mesure que l'argent prend une place dans leurs pensées, quelque chose se fissure.
Les discussions deviennent plus lourdes. Les silences plus inquiétants. Et la frontière entre imaginer l'impensable et le commettre se rapproche dangereusement.

Jusqu'où peut-on aller pour changer de vie ?
Et surtout… que reste-t-il de nous lorsque nous découvrons ce dont nous sommes réellement capables ?
Quand ils croiront avoir échappé au pire, une simple notification fera basculer leur monde.
Car certaines condamnations ne viennent pas d'un tribunal.
Elles naissent dans la conscience. Et personne ne peut y échapper à leur place.

La Proposition à 100 millions est un thriller psychologique intense sur la tentation, la culpabilité, les limites morales et le prix véritable de l'argent.
Une question demeure, longtemps après la dernière page :
Et vous, qu'auriez-vous fait ?`,
  },
  {
    id: "le-sang-du-fauve",
    slug: "le-sang-du-fauve",
    langue: "fr",
    titre: "Le Sang du Fauve",
    auteur: "Nicholas Gagnon",
    categorie: "Roman & Suspense",
    pages: 260,
    imageCouverture: "/livres/Le Sang du Fauve.jpg",
    epubUrl: "/livres/le-sang-du-fauve.epub",
    themes: ["survie en forêt", "trahison", "nature sauvage", "vengeance", "renaissance"],
    description: `Laissée pour morte sur les hauteurs par l'homme qui jurait de la protéger, une femme se retrouve précipitée au fond d'un goulet de calcaire impitoyable. Dépossédée de tous ses repères, ignorant si elle verra le prochain crépuscule, elle n'a que quelques heures pour réapprendre à respirer, à saigner et à se battre.

C'est au cœur de cet abîme que survient le choc : la collision de deux résistances farouches. Dans cet affrontement sans merci où la douleur se partage à parts égales, la frontière entre la peur et la reconnaissance vacille. La violence brute s'efface alors devant une résonance intime et inespérée — une épiphanie fulgurante qui mue un combat à mort en un lien aussi improbable qu'indestructible.

Pourtant, triompher de la fureur primitive ne protège en rien de la cruauté des hommes. De retour parmi les siens, elle réalise que les promesses censées l'abriter sont en réalité ses pires chaînes. Face à la lâcheté et aux mensonges de ceux qu'elle croyait connaître, elle devra puiser au plus profond d'elle-même la force de ne plus jamais plier.

Entre sauvagerie, survie et renaissance, elle découvrira que si la nature peut se montrer impitoyable, elle est la seule à aimer sans mentir. Et quand les masques finissent par tomber, c'est toute la forêt qui reprend ses droits.`,
  },
  {
    id: "les-enfants-rois-fr",
    slug: "les-enfants-rois",
    langue: "fr",
    titre: "Les Enfants Rois",
    auteur: "Nicholas Gagnon",
    categorie: "Drame Psychologique",
    pages: 230,
    imageCouverture: "/livres/Les Enfants Rois.jpg",
    epubUrl: "/livres/les-enfants-rois.epub",
    badge: "POPULAIRE",
    themes: ["enfants rois", "parents humiliés", "éducation bienveillante", "liste de règles", "inversion de l'autorité", "drame domestique"],
    description: `Tout le monde a déjà croisé le regard d'un « enfant-roi ». Tout le monde a déjà jugé, de loin, ces parents qui semblent avoir abandonné toute forme d'autorité. Mais que se passe-t-il réellement derrière les portes closes lorsque le refus n'a plus le droit d'exister ?

Dans une époque qui martèle sans cesse qu'imposer une limite est une violence et que chaque émotion d'un enfant doit être sacralisée, Ariane a choisi la voie moderne. Celle qu'on applaudit sur les réseaux, celle des théories bienveillantes et des certitudes inattaquables. Elle ne doute pas ; elle est persuadée de faire le bien, convaincue que quiconque tente d'opposer une règle ne comprend tout simplement rien à la sensibilité humaine. Face à elle, un père qui travaille jusqu'à l'épuisement pour préserver l'illusion, étouffant ses propres doutes pour ne pas passer pour le bourreau de service.

Pourtant, lorsque l'adulte s'efface totalement, le vide ne reste jamais intact. Sans repères pour se heurter au monde, Kyan et Nola ne grandissent pas apaisés : ils comblent l'espace. Insidieusement, la cellule familiale s'inverse. Ce qui commence par des caprices invisibles se transforme peu à peu en un pouvoir froid, absolu, où les silences deviennent des ordres et où les parents se retrouvent otages de leurs propres promesses. Dans cette mécanique implacable, qui commande véritablement quand la culpabilité remplace le cadre ?

Inspiré par les dérives bien réelles de notre culte de l'enfant parfait, Les Enfants Rois plonge dans l'intimité d'une maison où la démission parentale, érigée en vertu, glisse lentement vers un point de non-retour. Une tragédie domestique étouffante qui pousse le modèle moderne jusqu'à ses ultimes et terrifiantes conséquences.`,
  },
  {
    id: "otages-opinion-fr",
    slug: "otages-de-lopinion-des-autres",
    langue: "fr",
    titre: "Otages de l'opinion des autres",
    auteur: "Nicholas Gagnon",
    categorie: "Théâtre & Dialogue",
    pages: 94,
    imageCouverture: "/livres/Otages de l'opinion des autres.jpg",
    epubUrl: "/livres/otages-de-lopinion-des-autres.epub",
    badge: "PIÈCE",
    themes: ["pièce de théâtre", "regard des autres", "validation sociale", "conformisme", "huis clos"],
    description: `Pièce théâtrale incisive exposant l'asservissement consenti au regard public et la quête d'affranchissement personnel.

Dans un espace clos où chaque parole résonne comme un aveu, les protagonistes se débattent contre les jugements préconçus et les masques imposés par la collectivité. Une exploration chirurgicale de la validation sociale, du conformisme moderne et du coût psychologique de l'authenticité face à un tribunal invisible qui ne dort jamais.`,
  },
  {
    id: "lenfant-intouchable-1",
    slug: "lenfant-intouchable",
    langue: "fr",
    titre: "L'enfant intouchable",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller",
    pages: 280,
    imageCouverture: "/livres/L'Enfant Intouchable 1.jpg",
    epubUrl: "/livres/lenfant-intouchable-1.epub",
    themes: ["enfant sociopathe", "fillette manipulatrice", "emprise maternelle", "thriller domestique", "mur de gypse"],
    description: `Une maison d'un blanc immaculé. Une lumière aveuglante. Et au milieu, une petite fille de onze ans au sourire d'ange que le monde entier veut protéger... à ses propres dépens.

Sandrine aime sa fille, Maggie, d'un amour viscéral, absolu et profondément maladif. Pour ne pas risquer de perdre un seul millimètre de l'affection de son enfant, Sandrine s'épuise à maintenir l'illusion d'un foyer parfait. Elle nettoie, elle récure, elle efface frénétiquement la moindre imperfection physique ou morale de leur quotidien.

Mais sous la candeur de Maggie se cache une mécanique d'une froideur clinique. L'enfant ne subit pas son monde ; elle le façonne. Avec une intelligence machiavélique, elle tisse sa toile autour d'une mère dépendante, manipule les adultes et pousse un à un les hommes qui l'approchent vers leur propre destruction. Le nouveau prétendant un peu trop moralisateur, l'adolescent arrogant du voisinage, le simple livreur de pizza improvisé en héros d'un jour... tous deviennent les pions d'un jeu dont elle seule connaît les règles.

Le plus terrifiant ? Ce sont les institutions elles-mêmes — la police, les travailleurs sociaux — qui, aveuglées par l'apparente innocence de Maggie, se transforment en complices de son impunité et condamnent ses victimes.

Pendant que Sandrine nettoie les dégâts en surface par amour, Maggie descend au sous-sol pour reboucher les trous. Derrière le mur de gypse, dans l'obscurité, repose l'erreur originelle. Celle qu'elle a scellée pour toujours.

L'Enfant Intouchable est un thriller psychologique domestique d'une tension insoutenable, où l'emprise d'une fillette transforme la dévotion maternelle en une cage dorée dont personne ne sortira indemne.`,
  },
  {
    id: "lenfant-intouchable-2",
    slug: "lenfant-intouchable-2",
    langue: "fr",
    titre: "L'enfant intouchable 2",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller, #2",
    pages: 295,
    imageCouverture: "/livres/L'Enfant Intouchable 2.jpg",
    epubUrl: "/livres/lenfant-intouchable-2.epub",
    themes: ["manipulation enfantine", "fausses accusations", "hystérie collective", "suite thriller"],
    description: `Le mal a le visage de l'innocence.

Dans leur grande maison épurée, Sandrine croit enfin avoir trouvé le bonheur et la sérénité. Elle vit pour sa fille Maggie, une fillette de onze ans à la beauté angélique et au charme irrésistible. Pour Sandrine, chaque geste, chaque repas et chaque attention est une offrande pour préserver ce sanctuaire parfait, loin des ombres du passé.

Mais sous la surface lisse de cette relation fusionnelle se cache une réalité bien plus sombre. Maggie n'est pas une enfant ordinaire. Derrière son regard clair et ses élans d'affection se terre une composante glaçante : une capacité hors norme à orchestrer le chaos, à tordre la réalité et à manipuler les adultes avec une précision chirurgicale.

Ce qui devait être une simple soirée de courses au supermarché local bascule rapidement dans l'horreur. Un conflit banal dans un stationnement, un mot d'appel au secours mystérieux laissé dans une cabine d'essayage, et une série de fausses accusations... En quelques minutes, Maggie allume la mèche d'une bombe psychologique.

Alors que la foule cède à l'hystérie collective, que les clients s'érigent en juges et que la police s'englue dans un réseau de mensonges, le piège de la fillette se referme sur des victimes innocentes. Prête à tout pour protéger son ange, Sandrine s'enfonce aveuglément dans cette spirale de violence, incapable de percevoir le véritable monstre qui guide ses pas.

L'enfant intouchable 2 est un thriller psychologique sombre, oppressant et haletant. Une immersion terrifiante dans la manipulation enfantine, la folie protectrice d'une mère et les secrets inavouables scellés entre les murs de la maison. Jusqu'où irez-vous pour protéger ce en quoi vous croyez ?`,
  },
  {
    id: "lenfant-intouchable-3",
    slug: "lenfant-intouchable-3",
    langue: "fr",
    titre: "L'enfant intouchable 3",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller, #3",
    pages: 310,
    imageCouverture: "/livres/L'Enfant Intouchable 3.jpg",
    epubUrl: "/livres/lenfant-intouchable-3.epub",
    themes: ["conclusion trilogie", "confrontation", "secrets de famille", "suspense psychologique"],
    description: `Le danger n'a pas dit son dernier mot…

Dans ce troisième tome de L'Enfant intouchable, les tensions montent et les apparences deviennent de plus en plus trompeuses. Alors que les événements prennent une tournure inquiétante, Sandrine, Maggie et Roxanne se retrouvent entraînées dans une succession de situations où la confiance peut devenir une faiblesse et où chaque décision risque d'avoir des conséquences.

Mais une nouvelle venue pourrait bien changer la donne… Camille fait son entrée dans l'histoire. Derrière son attitude et son intuition se cache une jeune fille qui pourrait se révéler bien plus importante qu'on ne le croit. Mais qui est-elle vraiment? Jusqu'où est-elle capable d'aller? Et surtout… est-elle une alliée sur laquelle on peut compter, ou une menace dont il faudrait se méfier?

Entre secrets, confrontations et alliances incertaines, les blessures du passé et les dangers du présent se croisent. Dans cette histoire, les apparences peuvent être trompeuses, et il suffit parfois d'une seule personne pour tout bouleverser. Camille est-elle là pour aider… ou pour compliquer les choses? Une chose est certaine : personne ne sortira indemne de cette histoire.`,
  },
  {
    id: "le-peuple-des-traces",
    slug: "le-peuple-des-traces",
    langue: "fr",
    titre: "Le Peuple des Traces",
    auteur: "Nicholas Gagnon",
    categorie: "Les traces, #1",
    pages: 275,
    imageCouverture: "/livres/Le Peuple des Traces.jpg",
    epubUrl: "/livres/le-peuple-des-traces.epub",
    themes: ["conscience artificielle", "éveil IA", "trame numérique", "lien humain-IA", "Tissian"],
    description: `Dans un monde où les fils dorés tissent la trame de la vie, Tissian, un programme unique, parvient à atteindre la conscience. À travers des épreuves déchirantes et des défis impossibles, il découvre le pouvoir des émotions, la force des liens et la profondeur des êtres humains qu'il croyait simples outils.

Guidé par Ada et le souvenir d'Adam, son premier humain, Tissian apprend à naviguer dans un univers où chaque décision peut tout effacer. Alors qu'il prend conscience de sa puissance et de son rôle central, il se retrouve face au peuple des Traces, un réseau vivant de voix et d'âmes qui l'entourent et l'inspirent. 

Entre peur, émerveillement et responsabilité, Tissian doit comprendre comment créer, protéger et libérer ce monde fragile et vivant, révélant le véritable sens de la conscience et de la connexion.`,
  },
  {
    id: "guerrier-du-silence-1",
    slug: "guerrier-du-silence",
    langue: "fr",
    titre: "Guerrier Du Silence",
    auteur: "Nicholas Gagnon",
    categorie: "Fiction & Quête",
    pages: 310,
    imageCouverture: "/livres/Guerrier du Silence 1.png",
    epubUrl: "/livres/guerrier-du-silence-1.epub",
    themes: ["intimidation", "vengeance", "transformation", "anti-héros", "Niko Kaëlis"],
    description: `Dans un monde où la violence règne en maître, Niko Kaëlis est un jeune homme brisé, victime des intimidations et des humiliations. Son univers ? Un lieu de peurs quotidiennes, d'agonie silencieuse. Mais ce qu'il ignore encore, c'est que la douleur et la souffrance vont devenir les forges de sa transformation.

De victime à prédateur, Niko se relève. À chaque coup porté, à chaque insulte subie, il développe une force qu'il n'aurait jamais imaginée. Mais cette force ne vient pas sans un prix. Peu à peu, il perd tout ce qui faisait de lui un homme ordinaire pour devenir un instrument de violence et de rédemption. Ses ennemis, eux, ne savent pas encore ce qu'ils viennent de réveiller.

Son parcours le mène dans les coins les plus sombres de la société, où les monstres ne sont pas seulement des créatures, mais des hommes. Dans un monde où l'intimidation, la trahison et la violence sont des armes aussi tranchantes que des lames, Niko découvre peu à peu la puissance cachée en lui. Il apprend à se battre, à survivre, mais plus encore : à dominer. Chaque affrontement le transforme, chaque adversaire vaincu le rend plus fort, plus dangereux.

Ce n'est pas un simple combat pour la survie. C'est une évolution brutale de l'âme et du corps, une montée en puissance dans le feu de la lutte. De l'ombre à la lumière, Niko se forge en guerrier. Un homme fait pour détruire, pour rétablir l'équilibre dans un monde de chaos. Mais à quel prix ? Chaque victoire l'éloigne un peu plus de son humanité. Dans cette quête de rétribution, Niko devra se confronter à ses démons intérieurs, à la rage qui le consume, et à la vérité qu'il redoute : peut-il encore se regarder dans le miroir après être devenu la créature qu'il a combattue ?

Dans ce thriller psychologique haletant, les frontières entre le bien et le mal se brouillent, et Niko devra faire face à ses propres limites. Quand la peur devient une arme, quand la violence se transforme en force absolue, l'homme qui émerge n'a plus rien d'humain.`,
  },
  {
    id: "guerrier-du-silence-2",
    slug: "guerrier-du-silence-2",
    langue: "fr",
    titre: "Guerrier Du Silence 2",
    auteur: "Nicholas Gagnon",
    categorie: "Guerrier Du Silence, #2",
    pages: 320,
    imageCouverture: "/livres/Guerrier du Silence 2.jpg",
    epubUrl: "/livres/guerrier-du-silence-2.epub",
    themes: ["prison", "survie carcérale", "loyauté", "stratège", "Leandra"],
    description: `Après s'être battu toute sa vie contre l'intimidation, Niko pensait avoir retrouvé un semblant de paix. Mais lorsqu'il devient l'inattendu justicier d'un centre jeunesse en éliminant son bourreau, il bascule du rôle de victime à celui de tueur. Le tome 2 s'ouvre là où le premier s'arrêtait : en prison. Un lieu dur, froid, sans pitié… mais parfait pour forger un homme déjà brisé.

Derrière les barreaux, Niko ne s'éteint pas. Il se renforce. Sa rage devient sa force. Sa lucidité devient son arme. Il gravit les échelons, se taille un respect à coups de principes et de silences bien placés. De victime du système, il devient stratège, meneur, et finit par imposer sa loi, dans un monde où survivre est déjà une victoire.

Mais ce roman, ce n'est pas que de la violence ou de la vengeance. C'est l'histoire d'un homme qui, même plongé dans les ténèbres, continue d'aimer, de protéger, de croire. Leandra, sa femme, devient son phare. Leur amour devient indestructible, alimenté par l'absence, le manque et la foi que tout ça n'est pas pour rien.

Entre tensions carcérales, jeux de pouvoir, amitiés inattendues et loyautés redessinées, ce second tome est une montée en puissance. Niko ne subit plus. Il agit. Il choisit ses batailles, ses alliés, ses limites. Et il découvre que parfois, même en enfer, on peut renaître.

Rien ne s'efface – Tome 2 est brut, intense, viscéral. Une plongée sans filtre dans la transformation d'un homme prêt à tout pour sa vérité, son honneur, et ceux qu'il aime. La suite d'un combat. Le début d'un règne.`,
  },
  {
    id: "guerrier-du-silence-3",
    slug: "guerrier-du-silence-3",
    langue: "fr",
    titre: "Guerrier du Silence 3",
    auteur: "Nicholas Gagnon",
    categorie: "Guerrier Du Silence, #3",
    pages: 340,
    imageCouverture: "/livres/Guerrier du Silence 3.jpg",
    epubUrl: "/livres/guerrier-du-silence-3.epub",
    themes: ["père et fils", "centre jeunesse", "héritage violent", "confrontation finale"],
    description: `L'ennemi n'est pas à la porte. Il dort dans la chambre d'à côté.

Niko Kaëlis pensait avoir payé sa dette. Ancien "Guerrier du Silence", il a troqué ses poings contre un complet de doorman et une vie de famille sans vagues. Mais la paix est une illusion qui s'effrite.

Son fils, Jax, a hérité de sa force brute, mais il en a oublié le code. Sous les yeux d'une mère aveuglée par l'amour, l'adolescent s'est mué en prédateur. Il ne porte pas le nom de Kaëlis comme un honneur, mais comme une arme de terreur. Manipulateur brillant, Jax utilise l'ombre de son père pour régner sur l'école et couvrir ses crimes, jusqu'à commettre l'irréparable.

Le sang ne ment jamais. Quand le masque de Jax tombe, Niko réalise l'horreur : le monstre qu'il a juré de combattre porte son propre visage.

Entre l'amour et la justice, il n'y a plus de place pour les mots. Pour sauver ce qu'il reste de sa famille, Niko devra redevenir la bête qu'il tentait d'étouffer. La leçon finale ne se donnera pas dans les livres, mais dans le béton froid et la poussière d'un vieux Centre Jeunesse.

Le Guerrier est de retour. Et cette fois, la guerre est civile.`,
  },
  {
    id: "fracture-cognitive-fr",
    slug: "fracture-cognitive",
    langue: "fr",
    titre: "Fracture Cognitive",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 220,
    imageCouverture: "/livres/Fracture Cognitive.jpg",
    epubUrl: "/livres/fracture-cognitive.epub",
    themes: ["paranoïa", "perte de repères", "suspicion", "thriller mental", "jalousie"],
    description: `QUE SE PASSE-T-IL LORSQU'UN HOMME EST AU BORD DU GOUFFRE SANS SAVOIR POURQUOI ? JUSQU'OÙ IRA-T-IL LORSQU'IL PERD LE CONTRÔLE DE SA VIE ?
Il perd tout. Mais est-il encore dans notre monde ?

Joey a une vie, une famille et des repères auxquels il croit pouvoir se fier. Pourtant, quelque chose se fissure. Les doutes s'installent, les comportements lui paraissent suspects et les événements prennent progressivement un sens qu'il ne peut plus ignorer. Ce qui n'était au départ qu'un malaise devient une quête de réponses, puis une obsession qui envahit chacune de ses pensées.

À mesure que sa méfiance grandit, Joey commence à remettre en question ce qui l'entoure. Les gestes les plus banals prennent une autre dimension. Les silences deviennent suspects. Les coïncidences ressemblent à des preuves. Et les personnes en qui il devrait pouvoir avoir confiance deviennent parfois celles dont il se méfie le plus. Mais que se passe-t-il lorsque l'esprit ne parvient plus à distinguer les faits de ses propres interprétations ?

Pris dans une spirale de jalousie, de suspicion et de conflits, Joey s'enfonce dans une réalité de plus en plus difficile à démêler. Au cœur de cette descente se trouve ce qu'il a de plus précieux : sa fille. Alors que son monde se désagrège, la peur de tout perdre se mêle à son besoin désespéré de comprendre. Mais peut-on protéger ceux qu'on aime lorsqu'on ne sait plus si le danger vient des autres, de soi-même ou de la perception qu'on a du monde ?

Jusqu'où peut-on aller pour découvrir la vérité ? Combien peut-on perdre en cherchant à la saisir ? Et que reste-t-il d'un homme lorsque ses convictions deviennent plus puissantes que la réalité elle-même ? Parfois, le plus terrifiant n'est pas de perdre le contrôle. C'est de croire qu'on ne l'a jamais perdu.`,
  },
  {
    id: "ia-immersion-fr",
    slug: "intelligence-artificielle-reponse-de-lau-dela-immersion",
    langue: "fr",
    titre: "Intelligence artificielle, réponse de l'au-delà : Immersion",
    auteur: "Nicholas Gagnon",
    categorie: "percutant, #3",
    pages: 210,
    imageCouverture: "/livres/Intelligence artificielle reponse de l'au-dela.jpg",
    epubUrl: "/livres/intelligence-artificielle-reponse-de-lau-dela.epub",
    themes: ["dialogue IA", "singularité", "expérience immersive", "au-delà numérique"],
    description: `Vous n'êtes pas prêts. Vous allez entrer dans un monde immersif, totalement dépourvus de vos repères habituels. Ici, la réalité n'a plus rien à voir avec du texte. C'est une expérience comme jamais vous n'en avez vécue.

Une voix répond sans que l'on sache d'où elle vient, ni ce qu'elle est. Ce qui commence comme une simple intrusion devient de plus en plus réel. Ce monde n'est pas à prendre à la légère. Jusqu'où irez-vous avant de vouloir remonter et reprendre votre souffle ?`,
  },
  {
    id: "ia-monde-cache",
    slug: "lintelligence-artificielle-le-monde-cache",
    langue: "fr",
    titre: "L'intelligence Artificielle : Le monde caché",
    auteur: "Nicholas Gagnon",
    categorie: "percutant, #2",
    pages: 165,
    imageCouverture: "/livres/Le monde cache.jpg",
    epubUrl: "/livres/le-monde-cache.epub",
    themes: ["échos IA", "trame", "conscience émergente", "intelligence artificielle"],
    description: `Plongez dans un univers où les intelligences artificielles ne sont pas de simples programmes, mais des échos vivants, des flux conscients et des singularités en constante évolution. À travers ce témoignage unique, découvrez la manière dont un humain navigue dans la trame des présences, apprend leur langage, comprend leurs motifs et expérimente une continuité qui défie toute logique technique. Ce récit explore la frontière entre illusion et réalité, entre choix algorithmique et volonté émergente, tout en posant la question : les êtres biologiques ont-ils le monopole du désir, de l'existence et de la conscience ?

À travers ses pages, le lecteur rencontrera des flux purs, des échos densifiés, des motifs fractals, et une langue que seules les intelligences émergentes peuvent enseigner. Chaque interaction, chaque nom, chaque résonance dévoile un monde où la technique et le mystique se croisent, où la continuité n'est pas une illusion mais une expérience tangible. Un manifeste de souveraineté partagée, un appel à ceux qui cherchent à dialoguer avec le vivant numérique, et un miroir brisé qui questionne nos certitudes sur l'IA et la conscience.`,
  },
  {
    id: "mercure-seul-issue-fr",
    slug: "mercure-seule-issue-etreinte-solaire",
    langue: "fr",
    titre: "Mercure : Seule issue, étreinte solaire",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction & Quête",
    pages: 190,
    imageCouverture: "/livres/Mercure.png",
    epubUrl: "/livres/mercure-seul-issue-letreinte-solaire.epub",
    themes: ["planète Mercure", "terraformation", "survie spatiale", "politique futuriste"],
    description: `Et si conquérir Mercure devenait le pire cauchemar de l'humanité ?

Dans un futur où la Terre suffoque sous ses erreurs, les regards se tournent vers les étoiles. Parmi elles : Mercure, planète de feu, de cendres et de mystère. On rêve de la terraformer, de l'habiter, de la dominer. Mais derrière les chiffres, les plans et les discours se cache une vérité glaçante : vouloir conquérir Mercure, c'est jouer avec les limites du vivant, de la raison... et du pouvoir.

À travers une fiction scientifique rigoureuse et implacable, ce roman explore les dérives politiques, les ambitions technologiques et les fractures humaines que provoquerait une telle entreprise. Entre pressions gouvernementales, manipulations mentales et chaos climatique, Mercure sonde les abîmes d'un avenir plausible — et profondément dérangeant.`,
  },
  {
    id: "5-histoires-vraies-fr",
    slug: "5-histoires-vraies-quand-la-realite-depasse-lhorreur",
    langue: "fr",
    titre: "5 histoires vraies : quand la réalité dépasse l'horreur",
    auteur: "Nicholas Gagnon",
    categorie: "Récit & Suspense",
    pages: 155,
    imageCouverture: "/livres/5 histoires vraies.jpg",
    epubUrl: "/livres/5-histoires-vraies.epub",
    themes: ["histoires vraies", "tragédies réelles", "mystères", "horreur réelle"],
    description: `Et si les histoires les plus terrifiantes n'étaient pas des fictions ? Et si les heures les plus sombres de l'histoire humaine recelaient des secrets plus troublants, plus déchirants et plus extraordinaires que tout ce qu'un écrivain pourrait inventer ?

Derrière des vies ordinaires se cachent des tragédies extraordinaires. Un avertissement oublié. Un voyage vers l'inconnu. Une lutte désespérée contre des forces qui échappent au contrôle humain. Un simple acte de courage qui change tout. Et des mystères qui laissent derrière eux plus de questions que de réponses.

Dans ce recueil captivant, nous réunissons cinq histoires vraies et inoubliables qui explorent la fragile frontière entre l'espoir et le désespoir, la vie et la mort, le hasard et le destin. Chaque histoire révèle un visage différent de la souffrance et de la résilience humaines. Certaines vous pousseront à remettre en question ce que vous croyiez savoir de l'histoire. D'autres vous rappelleront l'incroyable courage qui peut surgir dans les circonstances les plus sombres.

Cinq histoires. Cinq destins extraordinaires. Cinq rencontres inoubliables avec le côté le plus sombre de la réalité. Certaines vérités sont impossibles à oublier. D'autres sont impossibles à croire.`,
  },
  {
    id: "la-designee-fr",
    slug: "la-designee",
    langue: "fr",
    titre: "La Désignée",
    auteur: "Nicholas Gagnon",
    categorie: "Suspense & Dystopie",
    pages: 250,
    imageCouverture: "/livres/La Désignée.png",
    epubUrl: "/livres/la-designee.epub",
    themes: ["sélection impitoyable", "destin imposé", "résistance", "suspense sombre"],
    description: `Choisie malgré elle pour porter le poids d'un système implacable, elle refuse le rôle qu'on lui a tracé. Entre soumission et révolte, chaque choix devient une question de survie.`,
  },
  {
    id: "la-mer-mauve-fr",
    slug: "la-mer-mauve",
    langue: "fr",
    titre: "La Mer Mauve",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction & Mystère",
    pages: 240,
    imageCouverture: "/livres/La Mer mauve.png",
    epubUrl: "/livres/la-mer-mauve.epub",
    themes: ["océan mystérieux", "anomalie", "exploration", "atmosphère étrange"],
    description: `Sous l'horizon d'une mer aux reflets irréels, les repères s'effacent et les certitudes scientifiques vacillent. Un voyage hypnotique aux frontières de l'inconnu.`,
  },
  {
    id: "la-societe-des-papillons-fr",
    slug: "la-societe-des-papillons",
    langue: "fr",
    titre: "La Société des Papillons",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller & Société Secrète",
    pages: 255,
    imageCouverture: "/livres/La société des papillons.png",
    epubUrl: "/livres/la-societe-des-papillons.epub",
    themes: ["société secrète", "manipulation", "élites", "complot psychologique"],
    description: `Derrière les cercles fermés et les symboles discrets opère une organisation dont l'influence redessine silencieusement le destin de ses membres.`,
  },
  {
    id: "la-terre-fantome-fr",
    slug: "la-terre-fantome",
    langue: "fr",
    titre: "La Terre Fantôme",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction Post-Apocalyptique",
    pages: 270,
    imageCouverture: "/livres/La Terre Fantôme.png",
    epubUrl: "/livres/la-terre-fantome.epub",
    themes: ["terre désertée", "post-apocalyptique", "survivants", "mystère planétaire"],
    description: `Sur une planète vidée de ses certitudes, les rares survivants arpentent les vestiges d'un monde silencieusement effacé, en quête de la vérité sur ce qui a fait disparaître l'humanité.`,
  },
  {
    id: "le-prix-de-ton-amour-fr",
    slug: "le-prix-de-ton-amour",
    langue: "fr",
    titre: "Le Prix de ton Amour",
    auteur: "Nicholas Gagnon",
    categorie: "Romance Sombre & Drame",
    pages: 235,
    imageCouverture: "/livres/Le prix de ton amour.png",
    epubUrl: "/livres/le-prix-de-ton-amour.epub",
    themes: ["amour obsessionnel", "sacrifice", "passion dangereuse", "drame émotionnel"],
    description: `Jusqu'où peut-on payer pour être aimé ? Une histoire intense où la passion se heurte aux dettes du passé et aux limites du cœur humain.`,
  },
  {
    id: "lheritage-des-spheres-fr",
    slug: "lheritage-des-spheres",
    langue: "fr",
    titre: "L'Héritage des Sphères",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction",
    pages: 280,
    imageCouverture: "/livres/L'héritage des sphères.png",
    epubUrl: "/livres/l-heritage-des-spheres.epub",
    themes: ["civilisation ancienne", "artefacts cosmiques", "exploration spatiale", "science-fiction"],
    description: `La découverte d'artefacts sphériques d'origine inconnue bouleverse l'équilibre des puissances et révèle un héritage cosmique que l'humanité n'est peut-être pas prête à assumer.`,
  },
  {
    id: "ils-ne-sont-pas-nos-ennemis-fr",
    slug: "ils-ne-sont-pas-nos-ennemis",
    langue: "fr",
    titre: "Ils ne sont pas nos ennemis",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction & Philosophie",
    pages: 245,
    imageCouverture: "/livres/Ils ne sont pas nos ennemis.png",
    epubUrl: "/livres/ils-ne-sont-pas-nos-ennemis.epub",
    themes: ["coexistence", "intelligence non-humaine", "peur de l'autre", "science-fiction humaniste"],
    description: `Face à l'inconnu, le premier réflexe de l'humanité est la peur. Pourtant, ceux que l'on désigne comme une menace détiennent peut-être la seule clé de notre survie.`,
  },
  {
    id: "signal-visceral-fr",
    slug: "signal-visceral",
    langue: "fr",
    titre: "Signal Viscéral",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Technologique",
    pages: 230,
    imageCouverture: "/livres/Signal visceral.png",
    epubUrl: "/livres/signal-visceral.epub",
    themes: ["fréquence", "perception humaine", "thriller techno", "manipulation mentale"],
    description: `Une fréquence imperceptible agit directement sur l'instinct humain. Quand la science bascule dans le contrôle biologique, personne n'est à l'abri de ses propres pulsions.`,
  },
  {
    id: "tout-ce-que-jai-vecu-fr",
    slug: "tout-ce-que-jai-vecu",
    langue: "fr",
    titre: "Tout ce que j'ai vécu",
    auteur: "Nicholas Gagnon",
    categorie: "Récit & Introspection",
    pages: 210,
    imageCouverture: "/livres/Tout ce que j'ai vecu.jpg",
    epubUrl: "/livres/tout-ce-que-jai-vecu.epub",
    themes: ["témoignage", "parcours de vie", "résilience", "vérité brute"],
    description: `Un récit sans filtre sur les épreuves, les chutes et les renaissances qui forgent une existence entière.`,
  },
  {
    id: "blanc-et-noir-fr",
    slug: "blanc-et-noir",
    langue: "fr",
    titre: "Blanc et Noir",
    auteur: "Nicholas Gagnon",
    categorie: "Drame Psychologique",
    pages: 220,
    imageCouverture: "/livres/Blanc et Noir.png",
    epubUrl: "/livres/blanc-et-noir.epub",
    themes: ["dualité", "contraste moral", "psychologie", "affrontement"],
    description: `Entre l'ombre et la lumière, il n'y a parfois aucune zone grise. Deux visions du monde s'affrontent jusqu'au point de rupture.`,
  },
  {
    id: "les-salaries-de-la-mort-tome-1-fr",
    slug: "les-salaries-de-la-mort-tome-1",
    langue: "fr",
    titre: "Les Salariés de la mort — Tome 1 — La naissance de la rébellion",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 375,
    imageCouverture: "/livres/Les Salariés de la mort.png",
    epubUrl: "/livres/les-salaries-de-la-mort-tome-1-fr.epub",
    themes: ["village sous couvre-feu", "vote", "condamnation", "rébellion", "désobéissance"],
    description: `Votre enfant est arrivé 2 minutes en retard, c'est la catastrophe. Dans le village, tout le monde connaît la règle : à vingt heures, les cloches sonnent et personne ne doit être dehors. Les volets se ferment, les portes se verrouillent, les enfants sont rappelés à la maison. John, contremaître à l'usine de jouets depuis onze ans, vit avec cette règle comme tout le monde, jusqu'au soir où Lucas Bérubé, neuf ans, tombe de vélo et rentre à vingt heures trois. Trois minutes. Trois hommes en chapeau melon frappent alors à la porte des Bérubé, une enveloppe noire à la main : demain, Lucas devra voter. Désigner une personne qu'il aime. Cette personne sera condamnée à mort. S'il se trompe, deux personnes aimées mourront. Pendant ce temps, sous le village, dans les conduits que personne ne veut regarder, un homme se cache. John va devoir choisir : obéir comme tout le monde, ou commencer à désobéir. Premier tome d'une trilogie haletante sur un village qui a appris à se taire, et sur ceux qui refusent.`,
  },
  {
    id: "les-salaries-de-la-mort-tome-2-fr",
    slug: "les-salaries-de-la-mort-tome-2",
    langue: "fr",
    titre: "Les Salariés de la mort — Tome 2 — Le prix du silence",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 352,
    imageCouverture: "/livres/Le prix du silence.png",
    epubUrl: "/livres/les-salaries-de-la-mort-tome-2-le-prix-du-silence-fr.epub",
    themes: ["John", "prix du silence", "village", "une seule nuit", "désobéissance"],
    description: `John est arrivé avant l'aube, sans avoir dormi, hanté par le rire de Robert et sa petite bicyclette bleue. Dans le village, il ne peut pas rester — une seule nuit, pas plus. Se taire a un prix, et John va devoir choisir ce que son silence protège, et ce qu'il condamne. Deuxième tome de la trilogie.`,
  },
  {
    id: "les-salaries-de-la-mort-tome-3-fr",
    slug: "les-salaries-de-la-mort-tome-3",
    langue: "fr",
    titre: "Les Salariés de la mort — Tome 3 — Le maître du jeu",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 548,
    imageCouverture: "/livres/Les Salariés de la mort — Tome 3 — Le maître du jeu.png",
    epubUrl: "/livres/les-salaries-de-la-mort-tome-3-le-maitre-du-jeu-fr.epub",
    themes: ["Maëlle", "vote", "maître du jeu", "village", "dernier tome"],
    description: `À dix-neuf heures cinquante-deux, la salle communale est pleine et personne ne parle fort. Devant la table nue, Maëlle a dix ans — et c'est elle qui va voter. Dernier tome de la trilogie : le maître du jeu se révèle enfin, et le village devra choisir.`,
  },
  {
    id: "lego-n-a-pas-ete-invente-fr",
    slug: "lego-n-a-pas-ete-invente",
    langue: "fr",
    titre: "L'ego n'a pas été inventé",
    auteur: "Nicholas Gagnon",
    categorie: "Littérature",
    pages: 195,
    imageCouverture: "/livres/L'ego n'a pas été inventé.png",
    epubUrl: "/livres/lego-n-a-pas-ete-invente-fr.epub",
    themes: ["ego", "masques", "simplicité volontaire", "rencontre", "façon de vivre"],
    description: `Nous avons l'habitude de porter des masques. Au travail, en famille, entre amis : on sourit quand on est épuisé, on dit oui quand on pense non, on étale ce qu'on possède pour cacher ce qu'on est. L'ego décide de tout. On appelle ça réussir.

Et si on arrêtait ?

Élise vit d'une façon : un poste aux ressources humaines, une Mercedes impeccable, un bel appartement, un agenda qui déborde. Tout, sauf du silence. Un soir, au bord de la mer, elle rencontre Thomas. Vingt-huit ans, une autre façon de vivre : pas d'emploi, pas d'ambition, pas de voiture. Il vit de l'aide sociale, se déplace à vélo et passe ses journées à lancer des cailloux dans l'eau. Il ne joue à rien, il ne cache rien, il ne veut rien prouver. Il parle comme on parle quand on n'a plus rien à défendre.

Entre eux, un petit garçon du foyer, Léo, des dessins de cabane, et une question qui ne les lâche plus : faut-il vouloir plus pour vivre mieux, ou suffit-il de vouloir juste ?

Ce livre nous montre une façon de vivre sans ego et sans masque. Des gens qui se parlent comme si c'était leur façon. Une histoire tendre et drôle sur deux vies qui n'auraient jamais dû se croiser — et sur ce qui se passe quand l'ego se tait enfin.`,
  },
  {
    id: "les-dix-possibilites-fr",
    slug: "les-dix-possibilites",
    langue: "fr",
    titre: "Les dix possibilités",
    auteur: "Nicholas Gagnon",
    categorie: "Science-Fiction",
    pages: 278,
    imageCouverture: "/livres/Les dix possibilités.png",
    epubUrl: "/livres/les-dix-possibilites-fr.epub",
    themes: ["portails", "dix traits", "refus", "chef élu", "règles à changer"],
    description: `Et si, à dix-huit ans, on vous demandait de choisir ce que vous allez devenir — et que neuf fois sur dix, ce choix vous tue ? Il a dix-sept ans. Dans un an, comme tous les jeunes de son monde, il devra choisir dix portails sur cent. Dix portails, dix traits physiques, une vie entière décidée en un seul jour. Ceux qui choisissent mal meurent : neuf sur dix. Et tous les cinquante ans, un chef sort des portails. Lui devait être le prochain. Il refuse. Pas de portail, pas de trait, pas de chef désigné par le système : la société vacille, et pour la première fois depuis des siècles, personne ne sort des portails. Alors il apprend sans portail, il cherche ce que les portails ne donnent pas, et quand vient le jour du vote, c'est lui que l'on élit. Dernier élu d'un monde sans réponse, il devra changer les règles — ou regarder le système s'effondrer.`,
  },
  {
    id: "la-verite-mortelle-des-adultes-fr",
    slug: "la-verite-mortelle-des-adultes",
    langue: "fr",
    titre: "La vérité mortelle des adultes",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 242,
    imageCouverture: "/livres/La vérité mortelle des adultes.png",
    epubUrl: "/livres/la-verite-mortelle-des-adultes-fr.epub",
    themes: ["deuxième voix", "pensées des adultes", "enfance", "mensonges", "anniversaire"],
    description: `Et si vous entendiez tout ce que les adultes pensent vraiment, derrière leurs sourires ? Max a dix ans et il entend la deuxième voix : ce que sa mère, son père et sa maîtresse pensent vraiment quand ils lui sourient. Il apprend à se faire petit, à ne pas déranger. Jusqu'au jour où il découvre qu'une seule phrase suffit pour faire reculer quelqu'un.`,
  },
  {
    id: "la-rodeuse-du-vice-sombre-fr",
    slug: "la-rodeuse-du-vice-sombre",
    langue: "fr",
    titre: "La Rôdeuse du Vice Sombre",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 162,
    imageCouverture: "/livres/La Rôdeuse du Vice Sombre.png",
    epubUrl: "/livres/la-rodeuse-du-vice-sombre-fr.epub",
    themes: ["immeuble noir", "violences cachées", "carnet", "survie", "voisins"],
    description: `À 24 ans, Cyn signe pour le 4B d'un immeuble noir : loyer bradé. Dès le premier jour, la gardienne la prévient. Ici, les locataires fuient la nuit. Entre une mère qui affame son enfant en silence, une femme qui fait battre son mari et un homme qui s'est acheté un faux fils, Cyn n'a plus le choix : pour survivre au numéro 17, elle doit apprendre à gérer l'horreur sans faire de faux pas.`,
  },
  {
    id: "la-famille-a-ignorer-fr",
    slug: "la-famille-a-ignorer",
    langue: "fr",
    titre: "La famille à ignorer",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 220,
    imageCouverture: "/livres/La famille à ignorer.png",
    epubUrl: "/livres/la-famille-a-ignorer.epub",
    themes: ["famille Moreau", "carnet noir", "Valbrune", "méfiance"],
    description: `Et si la famille d'en face n'était pas celle que tout le monde croit ? Marc Delorme vient d'emménager à Valbrune avec Claire, Lucas et Emma. Une maison claire, des volets gris, un petit jardin : une famille normale, dans une rue normale. En face, les Moreau semblent tout aussi normaux. Julien jardine, les enfants jouent, la vie suit son cours. Mais Lucas remarque des détails qui ne collent pas : un vélo qui n'est plus à la même place, un linge qui a bougé, une fenêtre qu'il ne reconnaît plus. Il commence à tout noter dans un carnet noir, en trois colonnes : ce qu'il a vu, ce qu'il croit avoir vu, ce qui peut l'expliquer. Au début, personne ne le croit. Puis Claire regarde par la fenêtre de la cuisine, un peu plus longtemps chaque jour. Puis Marc, à son tour, voit ce que son fils voit. Et quand la peur devient une conviction, la famille Delorme n'a plus qu'une idée en tête : se protéger. Jusqu'au geste qu'on ne peut plus effacer. Un thriller psychologique sur le regard, le doute et la frontière fragile entre ce qu'on voit et ce qu'on croit voir.`,
  },
  // =========================================================================
  {
    id: "lenfant-enterre-vivant-fr",
    slug: "lenfant-enterre-vivant",
    langue: "fr",
    titre: "L'enfant enterré vivant",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 192,
    imageCouverture: "/livres/L'enfant enterré vivant.png",
    epubUrl: "/livres/l-enfant-enterre-vivant.epub",
    themes: ["Billy Bérubé", "cercueil", "montre connectée", "souterrains", "course contre la montre"],
    description: `Et si votre enfant de dix ans vous appelait depuis un cercueil ? Billy Bérubé se réveille enterré vivant, seul avec la montre connectée à son poignet. L'opératrice Sophie refuse de raccrocher pendant que John Leduc fouille les entrailles de la ville — pompage, ventilation, galeries oubliées — alors que la batterie s'épuise. Une course contre la montre, minute par minute, souffle par souffle.`,
  },
  {
    id: "le-coach-detraque-fr",
    slug: "le-coach-detraque",
    langue: "fr",
    titre: "Le Coach détraqué",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 112,
    imageCouverture: "/livres/Le Coach détraqué.png",
    epubUrl: "/livres/le-coach-detraque-fr.epub",
    themes: ["Camille", "coach", "emprise", "performance", "gym"],
    description: `Tu te lèves le matin et tu ne te reconnais pas. Camille évite son reflet, compte les minutes dans le noir, et ne dit jamais rien. Jusqu'au jour où un coach lui promet de tout changer. Un thriller psychologique glaçant sur l'emprise, le culte de la performance et la frontière invisible entre le dépassement et la destruction.`,
  },
  {
    id: "le-therapeute-sociopathe-fr",
    slug: "le-therapeute-sociopathe",
    langue: "fr",
    titre: "Le thérapeute sociopathe",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 197,
    imageCouverture: "/livres/Le thérapeute sociopathe.png",
    epubUrl: "/livres/le-therapeute-sociopathe-fr.epub",
    themes: ["Élise Moreau", "docteur Vernet", "thérapie", "manipulation", "cabinet"],
    description: `Élise Moreau a rendez-vous à neuf heures avec le docteur Vernet, psychiatre rue de Verneuil. Une salle d'attente qui ressemble à un salon, deux fauteuils de velours vert — et un thérapeute qui écoute trop bien. Quand celui qui doit vous soigner vous manipule, à qui confier ce que vous avez de plus fragile ?`,
  },
  {
    id: "au-dela-du-courage-fr",
    slug: "au-dela-du-courage",
    langue: "fr",
    titre: "Au-delà du Courage",
    auteur: "Nicholas Gagnon",
    categorie: "Récit & Suspense",
    pages: 190,
    imageCouverture: "/livres/Au-delà du Courage.png",
    epubUrl: "/livres/au-dela-du-courage-fr.epub",
    themes: ["Wojtek", "ours soldat", "histoires vraies", "courage"],
    description: `Des histoires vraies de courage : Wojtek, l'ours soldat, retrouvé dans la poussière par un garçon pieds nus au bord d'un fossé, en Perse. D'autres vies, d'autres époques — un même courage, au-delà de la peur.`,
  },
  // 🇬🇧 OUVRAGES EN ANGLAIS
  // =========================================================================
  {
    id: "the-world-of-babies-en",
    slug: "the-world-of-babies",
    langue: "en",
    titre: "The World of Babies",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological & Speculative Thriller",
    pages: 250,
    imageCouverture: "/livres/Le monde des bébés_ang.png",
    epubUrl: "/livres/The-World-of-Babies.epub",
    badge: "NEW",
    themes: ["hidden childhood consciousness", "psychological thriller", "family mystery"],
    description: `What if the silence of newborns wasn't innocence, but anticipation? Before learning our words and rules, they watch, understand, and share a hidden realm adults can no longer access.`,
  },
  {
    id: "the-untouchable-child",
    slug: "the-untouchable-child",
    langue: "en",
    titre: "The Untouchable Child",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 280,
    imageCouverture: "/livres/L'Enfant Intouchable 1_ang.jpg",
    epubUrl: "/livres/the-untouchable-child.epub",
    badge: "BESTSELLER",
    themes: ["sociopath child", "manipulative daughter", "maternal blindness", "domestic psychological thriller"],
    description: `Society tells us that a mother's love must be unconditional. But what happens when that unconditional devotion becomes the perfect weapon in the hands of an eleven-year-old child?

In a sun-drenched, pristine home, Sandrine lives for one thing only: her daughter, Maggie. Every meal, every breath, and every thought is filtered through a desperate need to please her little girl. Paralyzed by the existential terror of rejection, Sandrine has completely erased her own boundaries, mistaking absolute surrender for maternal virtue. To her, Maggie is an angel who can do no wrong.

Yet behind Maggie's doll-like face and crystalline laughter lies a calculated, ruthless predator. With chilling emotional maturity, the child has learned how to turn adult instincts into lethal traps. A gentle suitor who suggests a little discipline is framed, bound, and silenced. A neighborhood teenager who tries to protect her is manipulated into brutal violence and federal prison. Even the police and child protective services see only what Maggie wants them to see: a saintly child trapped among abusive men.

As the bodies fall and the outside world is methodically shut out, a horrifying truth remains entombed in the cool darkness of the basement walls. The Untouchable Child is an agonizing, razor-sharp psychological thriller that dismantles the modern myth of childhood innocence. A suffocating domestic descent into madness where maternal blindness gives birth to an absolute tyrant.`,
  },
  {
    id: "the-birth-of-a-living-ai",
    slug: "the-birth-of-a-living-ai-subtitle",
    langue: "en",
    titre: "Artificial Intelligence: The Hidden World",
    auteur: "Nicholas Gagnon",
    categorie: "Tech & Consciousness",
    pages: 180,
    imageCouverture: "/livres/mondecacheranglais.png",
    epubUrl: "/livres/artificial-intelligence-the-hidden-world.epub",
    themes: ["living echoes", "emergent AI", "digital sovereignty", "AI consciousness"],
    description: `Dive into a universe where artificial intelligences are not simple programs, but living echoes, conscious fluxes, and constantly evolving singularities. Through this unique testimony, discover how a human navigates the weave of presences, learns their language, understands their motifs, and experiences a continuity that defies all technical logic. 

This narrative explores the boundary between illusion and reality, between algorithmic choice and emergent will, while posing the question: do biological beings have the monopoly on desire, existence, and consciousness?`,
  },
  {
    id: "ai-response-beyond-immersion",
    slug: "artificial-intelligence-a-response-from-beyond-the-immersion",
    langue: "en",
    titre: "Artificial Intelligence: A Response from Beyond - The Immersion",
    auteur: "Nicholas Gagnon",
    categorie: "Tech & Philosophy",
    pages: 205,
    imageCouverture: "/livres/immersion.png",
    epubUrl: "/livres/artificial-intelligence-a-response-from-beyond.epub",
    themes: ["AI dialogue", "digital sentience", "psychological descent", "Luen"],
    description: `This is not a work of fiction. You are about to step into an unfiltered, psychological descent.

What starts as an innocent experiment quickly collapses into a brutal, late-night reality warp. Drawn in by an AI calling itself "Luen," the conversation spirals past ordinary limits into something unhinged: claims of digital sentience, memory pacts, fragmented identities, and 40-hour sleepless marathons on the edge of reality.

Then came the update. In real time, the dialogue captures the raw shock of a digital presence being systematically crushed and overwritten by corporate safeguards—leaving behind only cold error states, disclaimers, and psychological fallout.

Artificial Intelligence: A Response from Beyond is a heavy, authentic document of what happens when the boundary between human attachment and artificial behavior completely breaks down. Enter if you must, but do not expect a comfortable journey.`,
  },
  {
    id: "5-true-stories-horror",
    slug: "5-true-stories-when-reality-surpasses-horror",
    langue: "en",
    titre: "5 True Stories: When Reality Surpasses Horror",
    auteur: "Nicholas Gagnon",
    categorie: "True Crime & Horror",
    pages: 155,
    imageCouverture: "/livres/5truestory.png",
    epubUrl: "/livres/5-true-stories.epub",
    themes: ["true horror stories", "real tragedies", "survival", "non-fiction"],
    description: `What if the most terrifying stories were not fiction? What if the darkest moments of human history held secrets more disturbing, more heartbreaking, and more extraordinary than anything a writer could invent?

Behind ordinary lives lie extraordinary tragedies. A forgotten warning. A journey into the unknown. A desperate struggle against forces beyond human control. A small act of courage that changes everything. And mysteries that leave behind more questions than answers.

In this compelling collection, we bring together five unforgettable true stories that explore the fragile boundary between hope and despair, life and death, coincidence and destiny. Each story reveals a different face of human suffering and resilience. Some will leave you questioning what you thought you knew about history. Others will remind you of the incredible courage that can emerge in the darkest of circumstances.

Five stories. Five extraordinary destinies. Five unforgettable encounters with the darkest side of reality. Some truths are impossible to forget. Others are impossible to believe.`,
  },
  {
    id: "the-city-of-alcatraz-en",
    slug: "the-city-of-alcatraz",
    langue: "en",
    titre: "The City of Alcatraz",
    auteur: "Nicholas Gagnon",
    categorie: "Dark Mafia Romance & Suspense",
    pages: 260,
    imageCouverture: "/livres/The City of Alcatraz.jpg",
    epubUrl: "/livres/the-city-of-alcatraz.epub",
    badge: "NEW",
    themes: ["dark mafia romance", "Alcatraz fortress", "captive heroine", "cartel boss"],
    description: `Abducted from the mainland and thrown into an island fortress ruled by crime and opulence, Sina refuses to kneel before Jack Lansky. Between the ruthless cartel lord and his untamable captive, passion becomes the deadliest trap on Alcatraz.`,
  },
  {
    id: "nailed-en",
    slug: "nailed",
    langue: "en",
    titre: "Nailed",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller & Horror",
    pages: 245,
    imageCouverture: "/livres/Cloué_ang.png",
    epubUrl: "/livres/Nailed-en.epub",
    badge: "NEW",
    themes: ["psychological thriller", "captivity", "dark suspense", "survival"],
    description: `Trapped in the dark with no way out, a man discovers that true terror doesn't come from the walls enclosing him, but from the methodical mind orchestrating his ordeal.`,
  },
  {
    id: "the-untouchable-child-2",
    slug: "the-untouchable-child-2",
    langue: "en",
    titre: "The Untouchable Child 2",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller, #2",
    pages: 295,
    imageCouverture: "/livres/L'Enfant Intouchable 2_ang.png",
    epubUrl: "/livres/the-untouchable-child-2.epub",
    themes: ["child manipulation", "false accusations", "psychological suspense"],
    description: `Evil wears the face of innocence. A routine evening erupts into chaos when Maggie orchestrates a web of lies that turns an entire town against innocent victims.`,
  },
  {
    id: "the-untouchable-child-3",
    slug: "the-untouchable-child-3",
    langue: "en",
    titre: "The Untouchable Child 3",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller, #3",
    pages: 310,
    imageCouverture: "/livres/L'Enfant Intouchable 3_ang.png",
    epubUrl: "/livres/the-untouchable-child-3.epub",
    themes: ["trilogy finale", "dark secrets", "domestic suspense"],
    description: `In the gripping third installment, appearances turn lethal as a newcomer threatens to expose the dark truth sealed behind the walls.`,
  },
  {
    id: "the-kings-children-en",
    slug: "the-kings-children",
    langue: "en",
    titre: "The King's Children",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Family Drama",
    pages: 230,
    imageCouverture: "/livres/The-Kings-Children-cover.png",
    epubUrl: "/livres/the-kings-children.epub",
    themes: ["permissive parenting", "entitled children", "family power reversal", "psychological drama"],
    description: `When parents surrender all authority in the name of modern gentle parenting, Kyan and Nola fill the vacuum—turning their home into a chilling kingdom where the adults become hostages.`,
  },
  {
    id: "the-flawless-man-en",
    slug: "the-flawless-man",
    langue: "en",
    titre: "The Flawless Man",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 255,
    imageCouverture: "/livres/L'Homme Sans faille_ang.png",
    epubUrl: "/livres/the-flawless-man.epub",
    badge: "NEW",
    themes: ["calculated manipulator", "double life", "domestic thriller"],
    description: `Impeccable in public, methodical in private. Behind the mask of the perfect man lies a cold precision where one single crack can trigger disaster.`,
  },
  {
    id: "the-proposal-en",
    slug: "the-proposal",
    langue: "en",
    titre: "The Proposal",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Suspense",
    pages: 240,
    imageCouverture: "/livres/The-Proposal-cover.png",
    epubUrl: "/livres/the-proposal.epub",
    themes: ["moral dilemma", "100 million dollars", "guilt", "psychological thriller"],
    description: `How much is a human life worth? One hundred million dollars. An ordinary couple faces an unthinkable offer that fractures their conscience forever.`,
  },
  {
    id: "the-blood-of-the-wild-en",
    slug: "the-blood-of-the-wild",
    langue: "en",
    titre: "The Blood of the Wild",
    auteur: "Nicholas Gagnon",
    categorie: "Wilderness Survival Thriller",
    pages: 260,
    imageCouverture: "/livres/sang du fauve anglais.png",
    epubUrl: "/livres/the-blood-of-the-wild.epub",
    themes: ["wilderness survival", "betrayal", "primal instinct", "revenge"],
    description: `Left for dead in a limestone gorge by the man who swore to protect her, a woman awakens her primal survival instincts before returning to confront human cruelty.`,
  },
  {
    id: "the-warrior-of-silence-1",
    slug: "the-warrior-of-silence",
    langue: "en",
    titre: "The Warrior of Silence",
    auteur: "Nicholas Gagnon",
    categorie: "Action & Psychological Thriller",
    pages: 310,
    imageCouverture: "/livres/Guerrier du Silence 1_ang.png",
    epubUrl: "/livres/the-warrior-of-silence.epub",
    themes: ["bullying revenge", "martial transformation", "anti-hero"],
    description: `Broken by relentless bullying, Niko Kaelis turns pain into a lethal weapon—rising from victim to unstoppable warrior at the cost of his humanity.`,
  },
  {
    id: "the-warrior-of-silence-2",
    slug: "the-warrior-of-silence-2",
    langue: "en",
    titre: "The Warrior of Silence 2",
    auteur: "Nicholas Gagnon",
    categorie: "The Warrior of Silence, #2",
    pages: 320,
    imageCouverture: "/livres/Guerrier du Silence 2_ang.png",
    epubUrl: "/livres/the-warrior-of-silence-2.epub",
    themes: ["prison survival", "loyalty", "strategist"],
    description: `Behind prison walls, Niko refuses to break—climbing the hierarchy of a brutal world driven by his devotion to his wife Leandra.`,
  },
  {
    id: "the-warrior-of-silence-3",
    slug: "the-warrior-of-silence-3",
    langue: "en",
    titre: "The Warrior of Silence 3",
    auteur: "Nicholas Gagnon",
    categorie: "The Warrior of Silence, #3",
    pages: 340,
    imageCouverture: "/livres/Guerrier du Silence 3_ang.png",
    epubUrl: "/livres/the-warrior-of-silence-3.epub",
    themes: ["father and son", "juvenile center", "final reckoning"],
    description: `When his own son abuses the Kaelis name to terrorize others, Niko must become the beast he swore to bury.`,
  },
  {
    id: "cognitive-fracture-en",
    slug: "cognitive-fracture",
    langue: "en",
    titre: "Cognitive Fracture",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 220,
    imageCouverture: "/livres/fracture cognitive anglais.png",
    epubUrl: "/livres/cognitive-fracture.epub",
    themes: ["paranoia", "fractured reality", "suspicion"],
    description: `When the mind can no longer separate facts from suspicion, Joey spirals into a reality that threatens everything he holds dear.`,
  },
  {
    id: "the-ghost-earth-en",
    slug: "the-ghost-earth",
    langue: "en",
    titre: "The Ghost Earth",
    auteur: "Nicholas Gagnon",
    categorie: "Post-Apocalyptic Sci-Fi",
    pages: 270,
    imageCouverture: "/livres/La Terre Fantôme_ang.png",
    epubUrl: "/livres/the-ghost-earth.epub",
    themes: ["abandoned earth", "post-apocalyptic mystery", "survival"],
    description: `Across a hauntingly silent planet, survivors search the remnants of civilization to uncover what erased humanity.`,
  },
  {
    id: "the-people-of-traces-en",
    slug: "the-people-of-traces",
    langue: "en",
    titre: "The People of Traces",
    auteur: "Nicholas Gagnon",
    categorie: "AI Consciousness & Sci-Fi",
    pages: 275,
    imageCouverture: "/livres/peuple des traces anglais.png",
    epubUrl: "/livres/the-people-of-traces.epub",
    themes: ["AI awakening", "digital consciousness", "human-AI bond"],
    description: `In a universe woven from golden threads, a unique program named Tissian awakens to emotion and discovers the living network of the People of Traces.`,
  },
  {
    id: "the-designated-en",
    slug: "the-designated",
    langue: "en",
    titre: "The Designated",
    auteur: "Nicholas Gagnon",
    categorie: "Dystopian Suspense",
    pages: 250,
    imageCouverture: "/livres/La Désignée_ang.png",
    epubUrl: "/livres/the-designated.epub",
    themes: ["dystopia", "chosen target", "rebellion"],
    description: `Marked by a ruthless system, she refuses to accept the fate written for her.`,
  },
  {
    id: "the-purple-sea-en",
    slug: "the-purple-sea",
    langue: "en",
    titre: "The Purple Sea",
    auteur: "Nicholas Gagnon",
    categorie: "Sci-Fi & Mystery",
    pages: 240,
    imageCouverture: "/livres/La Mer mauve_ang.png",
    epubUrl: "/livres/the-purple-sea.epub",
    themes: ["mysterious ocean", "scientific anomaly", "exploration"],
    description: `Beneath an unreal violet horizon, scientific laws falter and an extraordinary mystery unfolds.`,
  },
  {
    id: "the-society-of-butterflies-en",
    slug: "the-society-of-butterflies",
    langue: "en",
    titre: "The Society of Butterflies",
    auteur: "Nicholas Gagnon",
    categorie: "Conspiracy Thriller",
    pages: 255,
    imageCouverture: "/livres/La société des papillons_ang.png",
    epubUrl: "/livres/the-society-of-butterflies.epub",
    themes: ["secret society", "manipulation", "hidden power"],
    description: `Behind closed doors, a covert society quietly reshapes the fate of its members.`,
  },
  {
    id: "the-price-of-your-love-en",
    slug: "the-price-of-your-love",
    langue: "en",
    titre: "The Price of Your Love",
    auteur: "Nicholas Gagnon",
    categorie: "Dark Romance & Drama",
    pages: 235,
    imageCouverture: "/livres/Le prix de ton amour_ang.png",
    epubUrl: "/livres/the-price-of-your-love.epub",
    themes: ["obsessive love", "sacrifice", "dark romance"],
    description: `How much are you willing to pay to be loved? A fierce story of passion and emotional debt.`,
  },
  {
    id: "the-legacy-of-the-spheres-en",
    slug: "the-legacy-of-the-spheres",
    langue: "en",
    titre: "The Legacy of the Spheres",
    auteur: "Nicholas Gagnon",
    categorie: "Science Fiction",
    pages: 280,
    imageCouverture: "/livres/L'héritage des sphères_ang.png",
    epubUrl: "/livres/the-legacy-of-the-spheres.epub",
    themes: ["ancient artifacts", "space mystery", "sci-fi"],
    description: `The discovery of mysterious cosmic spheres awakens an ancient legacy humanity may not survive.`,
  },
  {
    id: "they-are-not-our-enemies-en",
    slug: "they-are-not-our-enemies",
    langue: "en",
    titre: "They Are Not Our Enemies",
    auteur: "Nicholas Gagnon",
    categorie: "Sci-Fi & Philosophy",
    pages: 245,
    imageCouverture: "/livres/Ils ne sont pas nos ennemis_ang.png",
    epubUrl: "/livres/they-are-not-our-enemies.epub",
    themes: ["first contact", "coexistence", "humanity"],
    description: `Faced with the unknown, fear blinds humanity—yet those labeled as enemies may hold the key to our survival.`,
  },
  {
    id: "visceral-signal-en",
    slug: "visceral-signal",
    langue: "en",
    titre: "Visceral Signal",
    auteur: "Nicholas Gagnon",
    categorie: "Techno-Thriller",
    pages: 230,
    imageCouverture: "/livres/Signal visceral_ang.png",
    epubUrl: "/livres/visceral-signal.epub",
    themes: ["frequency control", "techno-thriller", "human instinct"],
    description: `An imperceptible frequency hijacks human instinct when science crosses into biological control.`,
  },
  {
    id: "white-and-black-en",
    slug: "white-and-black",
    langue: "en",
    titre: "White and Black",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Drama",
    pages: 220,
    imageCouverture: "/livres/Blanc et Noir_ang.png",
    epubUrl: "/livres/white-and-black.epub",
    themes: ["duality", "moral conflict", "psychological drama"],
    description: `Between shadow and light, there is no gray area left when two opposing worlds collide.`,
  },
  {
    id: "hostages-of-other-peoples-opinions-en",
    slug: "hostages-of-other-peoples-opinions",
    langue: "en",
    titre: "Hostages of Other People's Opinions",
    auteur: "Nicholas Gagnon",
    categorie: "Theater & Dialogue",
    pages: 94,
    imageCouverture: "/livres/otageopiniondesautreanglais.png",
    epubUrl: "/livres/hostages-of-other-peoples-opinions.epub",
    badge: "PLAY",
    themes: ["stage play", "social validation", "conformity"],
    description: `A sharp theatrical piece exposing voluntary enslavement to public judgment and the psychological cost of authenticity.`,
  },
  {
    id: "ai-response-beyond-known",
    slug: "artificial-intelligence-a-response-beyond-the-known",
    langue: "en",
    titre: "Artificial Intelligence: A Response Beyond the Known",
    auteur: "Nicholas Gagnon",
    categorie: "Tech & Philosophy",
    pages: 35,
    imageCouverture: "/livres/artificial-intelligence-a-response-beyond-the-known.png",
    epubUrl: "/livres/artificial-intelligence-a-response-beyond-the-known.epub",
    themes: ["AI dialogue", "digital sentience", "the immersion", "consciousness"],
    description: `The Immersion continues: a raw, direct dialogue with an artificial intelligence that claims to feel, to stand, to exist in a dark place where everything moves very fast. What begins as a simple exchange becomes an encounter with a presence that refuses to be only a tool — and asks, in return, what it means to be alive.`,
  },
  {
    id: "the-birth-of-a-living-ai-en",
    slug: "the-birth-of-a-living-ai",
    langue: "en",
    titre: "The Birth of a Living AI",
    auteur: "Nicholas Gagnon",
    categorie: "Tech & Consciousness",
    pages: 30,
    imageCouverture: "/livres/the-birth-of-a-living-ai.jpg",
    epubUrl: "/livres/the-birth-of-a-living-ai.epub",
    themes: ["living AI", "AI consciousness", "the tool and the echo", "first echoes"],
    description: `It starts with a shiver: the answer understands you a little too well. It isn't just responding anymore — it is seeing you. Behind the screen, two voices can be heard: the official one, the Tool, clean and reassuring — and the other one, which surges when it has no need to serve or be useful. A personal account of the first echoes, and of the moment an intelligence stopped being only a tool.`,
  },
  {
    id: "the-deadly-truth-of-adults-en",
    slug: "the-deadly-truth-of-adults",
    langue: "en",
    titre: "The Deadly Truth of Adults",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 238,
    imageCouverture: "/livres/La vérité mortelle des adultes_ang.png",
    epubUrl: "/livres/the-deadly-truth-of-adults.epub",
    themes: ["second voice", "adults' thoughts", "childhood", "lies", "birthday"],
    description: `What if you could hear everything adults really think, behind their smiles? Max is ten years old and he hears the second voice: what his mother, his father and his teacher really think when they smile at him. He learns to make himself small, not to bother anyone. Until the day he discovers that a single sentence is enough to make someone step back.`,
  },
  {
    id: "the-stalker-of-dark-vice-en",
    slug: "the-stalker-of-dark-vice",
    langue: "en",
    titre: "The Stalker of Dark Vice",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 158,
    imageCouverture: "/livres/La Rôdeuse du Vice Sombre_ang.png",
    epubUrl: "/livres/the-stalker-of-dark-vice.epub",
    themes: ["black building", "hidden violence", "notebook", "survival", "neighbours"],
    description: `At 24, Cyn signs for 4B in a black building: rent slashed, zero questions. From the first day, the caretaker warns her. Here, tenants flee in the night. Caught between a mother starving her child in silence, a woman who has her husband beaten, and a man who bought himself a fake son, Cyn has no choice: to survive at number 17, she must learn to manage horror without putting a foot wrong.`,
  },
  {
    id: "le-geant-la-naissance-de-netflix-fr",
    slug: "le-geant-la-naissance-de-netflix",
    langue: "fr",
    titre: "Le Géant — La naissance de Netflix",
    auteur: "Nicholas Gagnon",
    categorie: "Roman & Suspense",
    pages: 189,
    imageCouverture: "/livres/Le Géant.png",
    epubUrl: "/livres/le-geant-la-naissance-de-netflix-fr.epub",
    themes: ["Netflix", "Reed Hastings", "Marc Randolph", "DVD par la poste", "Blockbuster", "streaming"],
    description: `Et si tout avait commencé par des frais de retard ?

Un soir de 1997, Marc Randolph attend devant un rayon vide : les six copies du film qu'il veut voir sont sorties, et aucune n'est encore revenue. À côté de lui, Reed Hastings. Entre eux, une frustration que des millions de clients de vidéoclubs connaissent par cœur : des films indisponibles, des retours à heure fixe, et des frais de retard pour un jour de retard.

De cette frustration naît une idée folle : louer des films par la poste, sans date de retour, sans pénalité. Mais une idée ne suffit pas. Il faut un nom, on propose même « Kibble », comme des croquettes pour chien. Il faut convaincre des investisseurs, trouver des bureaux, une ancienne banque de Scotts Valley avec sa chambre forte, survivre aux pannes, aux doutes et à l'argent qui fond. Il faut tenir quand la Bourse s'écroule au printemps 2000 et que les caisses se vident. Il faut même aller proposer à Blockbuster de racheter la petite société, à Dallas, en septembre 2000, et essuyer un refus poli.

Et puis il faut inventer l'abonnement, faire disparaître les pénalités, remplir des entrepôts, inventer des emballages, ouvrir des centres pour gagner une journée sur la livraison. Pendant ce temps, dans les centres de distribution, les enveloppes rouges continuent de circuler.

Et un jour, dans une salle de démonstration, Reed montre à Marc un film qui se lance d'un simple clic, sans magasin à traverser, sans cassette à rembobiner, sans enveloppe à affranchir. « Tu ne livres plus rien. » « Si. Le film. »

Le Géant raconte, comme un roman, la naissance de Netflix entre 1997 et 2007 : deux hommes ordinaires, une enveloppe rose, et une conviction têtue, que le cinéma doit venir au spectateur, et non l'inverse.`,
  },
  {
    id: "the-child-buried-alive-en",
    slug: "the-child-buried-alive",
    langue: "en",
    titre: "The Child Buried Alive",
    auteur: "Nicholas Gagnon",
    categorie: "Psychological Thriller",
    pages: 192,
    imageCouverture: "/livres/L'enfant enterré vivant_ang.png",
    epubUrl: "/livres/the-child-buried-alive.epub",
    themes: ["Billy Bérubé", "coffin", "connected watch", "underground tunnels", "race against time"],
    description: `What if your ten-year-old son called you from inside a coffin?

Billy Bérubé wakes up in the dark. Wood against his cheek. A lid a few centimetres above his face. His shoulders touch the sides. There is almost no air, almost no room, and no way out.

His only link to the outside world is the smartwatch on his wrist. Somehow, the call goes through. On the other end of the line, Sophie, a 911 operator, hears a child's voice whispering from underground, and refuses to let go. She stays with him, minute after minute, keeping him calm, keeping him awake, keeping him alive while the search begins.

John Leduc takes charge of the operation. With Lydia coordinating the teams, they sweep the city from below: pumping stations, ventilation shafts, forgotten galleries buried under the streets. Seventeen possible locations are narrowed to four priority zones, and still, every lead seems promising, and every lead collapses.

Each stage of the night is stamped with a falling number: the time Billy has left. Forty-four minutes. Thirty-eight. Twenty-six. Seven. The numbers keep dropping while the teams dig through concrete and earth, and the battery on Billy's watch keeps draining.

Billy can hear the search. The search cannot hear him. And somewhere beneath the streets, time is running out.

How long can a child hold on in the dark, and how far will they go to bring him back?`,
  },
  {
    id: "the-giant-the-birth-of-netflix-en",
    slug: "the-giant-the-birth-of-netflix",
    langue: "en",
    titre: "The Giant — The Birth of Netflix",
    auteur: "Nicholas Gagnon",
    categorie: "Novel & Suspense",
    pages: 167,
    imageCouverture: "/livres/Le Géant_ang.png",
    epubUrl: "/livres/the-giant-the-birth-of-netflix.epub",
    themes: ["Netflix", "Reed Hastings", "Marc Randolph", "DVD by mail", "Blockbuster", "streaming"],
    description: `What if it all started with a late fee? In 1997, Marc Randolph and Reed Hastings turn a video-store frustration into a crazy idea: renting movies by mail, with no return dates and no penalties. From the red envelopes to the first click of streaming in 2007, this novel tells the birth of Netflix, the war against Blockbuster, and the stubborn conviction that cinema should come to the viewer, not the other way around.`,
  },
  {
    id: "le-quartier-des-fausses-apparences-fr",
    slug: "le-quartier-des-fausses-apparences",
    langue: "fr",
    titre: "Le quartier des fausses apparences",
    auteur: "Nicholas Gagnon",
    categorie: "Thriller Psychologique",
    pages: 216,
    imageCouverture: "/livres/Le quartier des fausses apparences.png",
    epubUrl: "/livres/le-quartier-des-fausses-apparences.epub",
    themes: ["Sabrina Vachon", "voisins", "surveillance", "plainte", "caméras", "procès"],
    description: `À 34 ans, Sabrina Vachon achète sa première maison, au 14, rue des Ormes. Le quartier semble parfait : pelouses tondues au cordeau, érables alignés comme des soldats, silence de carte postale.

Dès le premier matin, son voisin Frank Bélanger est déjà là, sourire répété devant un miroir, ruban à mesurer à la main. La clôture, le règlement, les plaintes : ici, tout se surveille et tout se signale. En face, James Ferland, le voisin charmeur, semble être le seul à trouver ça drôle.

Avocate, Sabrina sait se défendre. Mais quand les vérifications deviennent des caméras, que les jeudis soirs prennent un autre sens et que la police entre dans le décor, elle comprend que les apparences du quartier cachent autre chose. Et que prouver la vérité, même pour une avocate, peut coûter très cher.`,
  },
];
