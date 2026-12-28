// French body sections for the trust + guide pages (trustPages.ts).
// Hand-translated, same facts and structure as the English source:
// owner Zainab Fatima, analytics/fonts/currency/local-storage
// disclosures unchanged. Lazy-loaded by TrustPage; the prerender
// imports it statically and asserts completeness at build time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_FR: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'La version courte',
      body: [
        'ToolKoraHub est créé et géré par Zainab Fatima. Les outils de ce site fonctionnent dans votre propre navigateur : lorsque vous fusionnez un PDF, compressez une photo ou comptez des mots, ce travail se fait sur votre appareil et le fichier ou le texte que vous avez saisi n’est pas envoyé sur notre serveur.',
        'Cela ne signifie pas que votre navigateur ne fait aucune requête réseau. Charger n’importe quel site web, y compris celui-ci, contacte des serveurs. Les sections ci-dessous nomment chaque tiers concerné pour que vous puissiez juger par vous-même au lieu de faire confiance à un slogan.',
      ],
    },
    {
      heading: 'Ce que nous ne collectons pas',
      body: [
        'Il n’y a pas de comptes utilisateurs, nous ne conservons donc ni noms, ni mots de passe, ni profils des visiteurs. Nous ne recevons pas les fichiers ni le texte que vous traitez avec les outils, et nous ne vendons de données personnelles à personne.',
      ],
    },
    {
      heading: 'Analyse d’audience (Google)',
      body: [
        'Nous utilisons Google Analytics via Google Tag Manager pour voir l’usage global — par exemple combien de personnes ont visité le site et quels outils sont populaires — afin de savoir quoi améliorer. Google peut déposer des cookies et traiter votre adresse IP et les informations de votre appareil selon sa propre politique de confidentialité. L’analyse ne reçoit jamais le contenu de vos fichiers ni le texte que vous saisissez dans un outil.',
        'Vous pouvez la bloquer avec les réglages de votre navigateur, un bloqueur de contenu ou les outils d’exclusion de Google lui-même ; tous les outils continuent de fonctionner sans elle.',
      ],
    },
    {
      heading: 'Polices (Google Fonts)',
      body: [
        'Les polices de la page sont chargées depuis Google Fonts, ce qui signifie que votre navigateur contacte les serveurs de polices de Google et que Google voit votre adresse IP lors de cette requête. Aucune donnée saisie dans les outils n’est envoyée avec les requêtes de polices.',
      ],
    },
    {
      heading: 'Taux de change',
      body: [
        'Les outils de conversion de devises récupèrent les taux de change publics auprès de open.er-api.com. Seule la demande de taux quitte votre appareil ; les montants que vous convertissez restent dans votre navigateur.',
      ],
    },
    {
      heading: 'Stockage sur votre appareil',
      body: [
        'Le site enregistre de petites préférences dans le stockage local de votre navigateur : votre langue, le thème clair/sombre, les outils enregistrés et récemment utilisés, et une liste d’outils en cache pour que les pages se chargent plus vite et puissent fonctionner hors ligne après la première visite. Cela reste sur votre appareil, ne nous est pas envoyé, et vous pouvez l’effacer à tout moment dans les réglages des données de site de votre navigateur.',
      ],
    },
    {
      heading: 'Hébergement',
      body: [
        'Le site est hébergé sur Cloudflare Pages. Comme tout hébergeur, Cloudflare traite les données de requête de base (adresse IP, type de navigateur, page demandée) pour servir les pages et se protéger contre les abus, selon sa propre politique de confidentialité.',
      ],
    },
    {
      heading: 'Enfants',
      body: [
        'ToolKoraHub est un site d’utilitaires pour le grand public et ne s’adresse pas aux enfants. Nous ne collectons pas sciemment d’informations personnelles auprès d’enfants ; sans comptes ni envois, il n’y a rien qu’un enfant puisse nous transmettre.',
      ],
    },
    {
      heading: 'Vos droits et contact',
      body: [
        `Zainab Fatima est la personne responsable de ce site. Pour toute question sur la confidentialité, ou pour demander quelles données existent à votre sujet (en pratique : uniquement l’analyse globale), écrivez à ${TRUST_CONTACT_EMAIL} ou envoyez un message à @buildwithzainab_ sur Instagram. Si cette politique change, la nouvelle version sera publiée sur cette page.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Qui crée ce site',
      body: [
        'ToolKoraHub est créé et entretenu par Zainab Fatima, développeuse de sites web et d’agents d’IA. Vous pouvez voir son travail et lui écrire sur Instagram à @buildwithzainab_.',
      ],
    },
    {
      heading: 'Pourquoi il existe',
      body: [
        'Les tâches quotidiennes avec des fichiers — réduire une photo pour un formulaire en ligne, fusionner des PDF, faire une facture, calculer la zakat — impliquent souvent d’envoyer des documents personnels sur le serveur d’un inconnu, de créer un compte ou de se heurter à un mur payant. ToolKoraHub fait ces travaux dans votre navigateur : gratuitement, sans inscription, et vos fichiers restent sur votre appareil.',
        'Il met l’ourdou en premier, avec une prise en charge complète de l’écriture de droite à gauche, aux côtés de l’anglais et d’autres langues, et inclut des outils propres au Pakistan comme les tailles de photo pour les formulaires NADRA, FPSC et PPSC, des calculateurs de zakat et de facture d’électricité, et le formatage du CNIC.',
      ],
    },
    {
      heading: 'Limites honnêtes',
      body: [
        'C’est un site jeune, créé de façon indépendante. Certains outils sont plus simples que les grandes alternatives commerciales, certaines versions dans d’autres langues sont traduites automatiquement et s’améliorent encore, et les résultats des calculateurs sont des estimations : confirmez toujours les chiffres importants auprès de la source officielle. Quand un outil ne peut pas bien faire quelque chose dans le navigateur, nous préférons le laisser de côté plutôt que de le simuler.',
      ],
    },
    {
      heading: 'Accessibilité',
      body: [
        'Nous visons des contrôles utilisables au clavier, un contraste lisible dans les thèmes clair et sombre, et un marquage correct de la langue et du sens d’écriture pour l’ourdou et les autres langues de droite à gauche. Si quelque chose est difficile à utiliser avec une technologie d’assistance, dites-le-nous sur la page de contact et nous le traiterons comme un bug.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Utilisation gratuite',
      body: [
        'Les outils de ToolKoraHub sont gratuits pour un usage personnel et commercial, sans compte. Les fichiers et documents que vous créez avec les outils vous appartiennent.',
      ],
    },
    {
      heading: 'Fournis tels quels',
      body: [
        'Les outils sont fournis « tels quels », sans garantie d’aucune sorte. Nous travaillons à les garder précis et disponibles, mais nous ne pouvons pas garantir que chaque résultat soit sans erreur ni que le site soit toujours accessible. Gardez vos propres copies des fichiers originaux importants avant de les modifier.',
      ],
    },
    {
      heading: 'Calculateurs et estimations',
      body: [
        'Les résultats des calculateurs — y compris les impôts, la zakat, la facture d’électricité, les prêts, la santé et les moyennes d’admission — sont des estimations basées sur les valeurs que vous saisissez et les règles intégrées à chaque outil. Les taux et les règles officiels changent. Pour les décisions d’argent, de santé, juridiques ou d’admission, confirmez le chiffre auprès de l’autorité officielle ou d’un professionnel qualifié avant d’agir.',
      ],
    },
    {
      heading: 'Votre responsabilité',
      body: [
        'Ne traitez que des fichiers et du contenu que vous avez le droit d’utiliser. N’utilisez pas les outils pour enfreindre la loi, violer les droits d’autrui ou tenter de perturber le site ou d’y accéder sans autorisation, y compris sa zone d’administration.',
      ],
    },
    {
      heading: 'Signatures et documents',
      body: [
        'Modifier un PDF (fusionner, diviser, annoter) peut invalider les signatures numériques existantes et peut supprimer les signets, les champs de formulaire ou les pièces jointes. Vérifiez le résultat avant de l’envoyer à un organisme officiel.',
      ],
    },
    {
      heading: 'Changements',
      body: [
        'Les outils et ces conditions peuvent changer à mesure que le site s’améliore. La version en vigueur est celle de cette page.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Nous contacter',
      body: [
        `ToolKoraHub est géré par Zainab Fatima. E-mail : ${TRUST_CONTACT_EMAIL}. Instagram : @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Les rapports de bugs sont plus utiles avec le nom de l’outil, votre appareil/navigateur et ce que vous attendiez par rapport à ce qui s’est passé. N’envoyez jamais par e-mail de mots de passe, de codes OTP, de numéros de CNIC ni de documents privés : nous n’en avons jamais besoin pour réparer un outil.',
      ],
    },
    {
      heading: 'Demandes d’outils',
      body: [
        'S’il manque un outil dont vous avez besoin, dites quel travail il devrait faire. Les demandes qui aident beaucoup de monde, surtout les tâches en ourdou et liées aux formulaires du Pakistan, passent en tête de file.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Aucun envoi d’utilisateur n’est hébergé',
      body: [
        'Les outils de ToolKoraHub traitent les fichiers dans le navigateur du visiteur. Nous n’hébergeons, ne stockons ni ne publions aucun fichier envoyé par les utilisateurs, il n’y a donc aucun contenu d’utilisateur sur nos serveurs à retirer.',
      ],
    },
    {
      heading: 'Signaler un problème',
      body: [
        `Si vous pensez que le matériel de ce site lui-même (texte, images ou code) enfreint vos droits d’auteur, écrivez à ${TRUST_CONTACT_EMAIL} avec : votre nom et vos coordonnées, l’identification de l’œuvre, l’URL exacte de la page et une déclaration selon laquelle vous croyez de bonne foi que l’usage n’est pas autorisé. Nous examinerons et répondrons, et nous retirerons ou corrigerons le matériel lorsque la réclamation est valide.`,
        'Le nom ToolKoraHub, le logo et le contenu du site appartiennent à Zainab Fatima sauf indication contraire. Les bibliothèques open source utilisées par le site restent sous leurs propres licences.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'La vérification en 1 minute',
      body: [
        'Ouvrez n’importe quel outil de fichiers, par exemple le fusionneur de PDF ou le compresseur d’images. Appuyez sur F12 (ou clic droit, Inspecter) et ouvrez l’onglet Réseau. Effacez-le, puis choisissez un fichier et lancez l’outil.',
        'Vous verrez la page, les polices et les requêtes d’analyse qui ont chargé le site, mais aucune requête transportant votre fichier. Le résultat est créé dans la page et téléchargé depuis votre propre navigateur.',
        'Vérification plus forte : chargez l’outil une fois, activez le mode avion et lancez-le à nouveau. Les outils qui n’ont pas besoin de données en direct continuent de fonctionner car le travail est local. Les outils de devises sont l’exception : ils récupèrent les taux de change publics, jamais vos montants.',
      ],
    },
    {
      heading: 'Ce qui quitte bien votre appareil',
      body: [
        'Liste honnête : Google Analytics (visites globales), Google Fonts, les requêtes de taux de change et les données de requête normales de l’hébergement. Tout cela est nommé dans la Politique de confidentialité. Le contenu de vos fichiers et le texte des outils n’en font pas partie.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Exigences courantes',
      body: [
        'Les formulaires en ligne au Pakistan demandent généralement une petite photo JPG. Limites typiques rencontrées : candidatures PPSC en dessous d’environ 25KB, FPSC en dessous d’environ 30KB, photos de passeport/DGIP d’environ 35x45mm et en dessous d’environ 20KB, photos d’identité type NADRA d’environ 350x467 pixels, et signatures d’environ 10-20KB.',
        'Ces limites changent et chaque portail est l’autorité finale. Lisez toujours la taille écrite sur le formulaire que vous remplissez, puis créez la photo avec ces KB exacts.',
      ],
    },
    {
      heading: 'Faites-la en une minute',
      body: [
        'Ouvrez le centre de photos pour formulaires, choisissez l’outil de KB exacts pour votre limite (20KB, 50KB, 100KB), sélectionnez votre photo et téléchargez le résultat. La photo est traitée dans votre navigateur et n’est pas envoyée, ce qui compte pour les photos de CNIC et de passeport.',
        'Conseils : utilisez un fond uni, regardez l’appareil photo de face, évitez les ombres et les filtres, et vérifiez la taille du fichier téléchargé avant de l’envoyer. Si le portail le rejette, essayez la taille en KB juste en dessous.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Commencez ici',
      body: [
        'Pour les rédactions et les devoirs, le compteur de mots compte les mots et caractères en ourdou pendant que vous écrivez. Le convertisseur d’ourdou romanisé vers l’ourdou convertit le texte en ourdou romanisé en écriture ourdoue. Le clavier ourdou offre un clavier à l’écran quand votre appareil n’en a pas.',
        'Pour les formulaires et les chèques, l’outil des roupies en lettres (ourdou) écrit un montant en lettres ourdoues. Le convertisseur de calendrier hégirien bascule entre les dates hégiriennes et grégoriennes. Les calculateurs de zakat, de facture d’électricité et de taxe mobile PTA couvrent les calculs courants du Pakistan.',
        'Tout est gratuit, ne nécessite aucune inscription et votre texte reste dans votre navigateur. Passez la langue du site en ourdou pour une interface complète de droite à gauche.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Tranches : le prix monte par paliers',
      body: [
        'L’électricité résidentielle au Pakistan est facturée par tranches : le premier bloc d’unités (par exemple jusqu’à 100) a un prix par unité, le bloc suivant (101-200) un prix plus élevé, puis 201-300, 301-400 et au-delà encore plus haut. Comme les unités ultérieures coûtent plus cher, doubler vos unités fait plus que doubler le coût de l’énergie.',
        'Au coût de l’énergie s’ajoutent des frais fixes, l’ajustement du prix du combustible, l’ajustement trimestriel des tarifs, la taxe sur l’électricité, la GST et d’autres prélèvements. Ils varient selon le mois et la compagnie (LESCO, K-Electric, IESCO, MEPCO et d’autres), si bien que deux foyers avec les mêmes unités peuvent recevoir des factures différentes.',
      ],
    },
    {
      heading: 'Protégé ou non protégé : la ligne des 200 unités',
      body: [
        'Les consommateurs qui restent à 200 unités ou moins pendant plusieurs mois de suite sont considérés comme protégés et paient des tarifs plus bas. Dépassez 200 et vous pouvez perdre ce statut, de sorte que la facture suivante est facturée aux tarifs non protégés : c’est le saut que les gens remarquent quand 201 unités coûtent beaucoup plus que 199.',
        'L’économie pratique découle de la structure : gardez l’usage mensuel en dessous de la limite de tranche dont vous êtes proche, déplacez les grosses charges (fer à repasser, pompe à eau, climatisation) hors de la même période de facturation quand c’est possible, et relevez votre compteur près de la date de relevé pour qu’une lecture estimée ne vous pousse pas au-delà d’une limite.',
      ],
    },
    {
      heading: 'Estimez avant l’arrivée de la facture',
      body: [
        'Utilisez le calculateur de facture d’électricité du Pakistan sur ToolKoraHub : saisissez vos unités pour voir l’estimation par tranches et comprendre dans quelle tranche vous tombez. C’est une estimation pour planifier : le calculateur utilise le tarif domestique S.R.O. 279(I)/2026 (12 fév. 2026, vérifié pour la dernière fois le 2026-12-27), les tarifs sont révisés par la NEPRA et le gouvernement, et le montant à payer est toujours celui imprimé sur votre facture officielle.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Les trois questions',
      body: [
        'Le calcul de la zakat répond à trois questions : (1) Quelle est ma richesse soumise à la zakat ? (2) Atteint-elle le nisab ? (3) Une année lunaire s’est-elle écoulée en restant au nisab ou au-dessus ? Si la réponse à tout est oui, la zakat est de 2,5 % du montant net.',
        'La richesse soumise à la zakat inclut normalement l’argent liquide, les soldes bancaires, l’or, l’argent, les marchandises/stocks commerciaux à vendre et l’argent qu’on vous doit et que vous espérez récupérer. Votre maison, votre voiture et vos biens personnels ne sont pas inclus. Les dettes exigibles sont déduites.',
      ],
    },
    {
      heading: 'Nisab : mesuré en or ou en argent',
      body: [
        'Le seuil du nisab se mesure couramment comme la valeur de 87,48 grammes d’or ou de 612,36 grammes d’argent. Comme l’argent est moins cher, le nisab en argent est beaucoup plus bas, et beaucoup de savants conseillent de l’utiliser pour que davantage de richesse soit purifiée et parvienne à ceux qui en ont besoin ; d’autres utilisent la mesure en or. Ce choix change si la zakat est due ou non pour les petits montants, suivez donc l’avis en qui vous avez confiance.',
        'Évaluez l’or et l’argent au prix du marché du jour à votre date de zakat. Pour les bijoux, la pratique diffère entre les écoles de pensée, surtout pour les pièces d’usage personnel habituel.',
      ],
    },
    {
      heading: 'Exemple résolu et outil',
      body: [
        'Exemple : argent liquide et banque Rs 400 000, or d’une valeur de Rs 600 000, marchandises commerciales Rs 200 000, dettes exigibles Rs 100 000. Net = Rs 1 100 000. Si c’est au-dessus de votre nisab, zakat = 2,5 % de 1 100 000 = Rs 27 500.',
        'Le calculateur de zakat du Pakistan sur ToolKoraHub fait cette arithmétique pour vous dans votre navigateur. C’est un calculateur, pas une fatwa : pour les pensions, l’évaluation des stocks commerciaux ou la richesse familiale commune, confirmez auprès d’un savant qualifié.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'D’abord l’ordre, ensuite la taille',
      body: [
        'Les portails demandent généralement un seul PDF avec plusieurs documents. Mettez-les dans l’ordre indiqué par l’annonce (normalement CNIC, page photo, certificats d’études, expérience), fusionnez-les et seulement ensuite compressez. Compresser chaque fichier séparément d’abord gaspille de la qualité et rend la taille finale imprévisible.',
        'Utilisez le fusionneur de PDF sur ToolKoraHub, puis ouvrez le fichier fusionné et vérifiez que chaque page est présente, à l’endroit et lisible avant de le réduire.',
      ],
    },
    {
      heading: 'Limites exactes en KB',
      body: [
        'Si le portail dit moins de 500KB, visez un peu en dessous de la limite, pas exactement dessus, car les portails mesurent les kilooctets légèrement différemment. Les outils de taille exacte (compresser un PDF à 100KB, 200KB, 500KB, 1MB) cherchent la qualité automatiquement. Les pages scannées se compressent beaucoup moins que les PDF de texte ; un scan flou forcé à 100KB peut devenir illisible et faire rejeter la candidature, alors rescanez avec une bonne lumière au lieu d’écraser un mauvais scan.',
        'La compression à taille exacte peut rastériser les pages, ce qui supprime le texte sélectionnable et la validité de la signature numérique. Gardez votre PDF fusionné original ; n’envoyez que la copie compressée.',
      ],
    },
    {
      heading: 'Vérification finale avant l’envoi',
      body: [
        'Ouvrez le fichier exact que vous allez envoyer. Vérifiez la première et la dernière page, zoomez à 100 % sur le plus petit texte, confirmez que le nom du fichier est simple (votre nom et le document, sans caractères spéciaux) et gardez une copie de ce que vous avez envoyé avec la date.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Les relations fixes',
      body: [
        'Les relations entre les unités ne changent pas : 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, et 1 murabba (carré) = 25 acres dans la majeure partie du Pendjab. Ainsi, 10 marla font un demi-kanal, et 2 kanal font un quart d’acre.',
      ],
    },
    {
      heading: 'Quel marla ? 272,25 ou 225 pieds carrés',
      body: [
        'Le marla standard utilisé dans les registres fonciers fait 272,25 pieds carrés (30,25 yards carrés), ce qui donne 1 kanal = 5 445 pieds carrés et 1 acre = 43 560 pieds carrés. Certaines sociétés de logement et anciennes parcelles urbaines utilisent un marla de 225 pieds carrés (25 yards carrés), faisant leur kanal de 4 500 pieds carrés. La différence est d’environ 17 %, assez pour changer une négociation de prix, demandez donc toujours quel marla le vendeur et le registre utilisent, et confirmez-le avec le document fard/registre.',
      ],
    },
    {
      heading: 'Exemples résolus',
      body: [
        'Une parcelle de 5 marla avec le marla standard fait 5 x 272,25 = 1 361,25 pieds carrés. Une parcelle de 1 kanal fait 20 marla = 5 445 pieds carrés. Un terrain de 3 kanal 10 marla fait 70 marla, soit 70/160 = 0,4375 acre.',
        'Le convertisseur marla, kanal et acre sur ToolKoraHub fait cette arithmétique instantanément. Il convertit les unités ; il ne vérifie ni la propriété, ni les limites, ni le standard de marla dans un registre concret.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Les tranches s’appliquent au salaire annuel',
      body: [
        'L’impôt sur le salaire se calcule sur le salaire annuel imposable total, pas mois par mois. Chaque tranche ne taxe que les revenus qui s’y trouvent : la première tranche peut être taxée à 0 %, la suivante à un petit pourcentage et les tranches supérieures à des taux plus élevés. Votre taux effectif est donc inférieur au taux de la tranche supérieure qui s’applique à votre dernière roupie.',
        'Les employeurs estiment votre salaire annuel, calculent l’impôt annuel et retiennent environ un douzième chaque mois. Une prime, des arriérés, une augmentation en cours d’année ou une arrivée/un départ en cours d’année change l’estimation, si bien qu’un mois peut montrer une déduction plus importante qui règle la différence.',
      ],
    },
    {
      heading: 'Ce qui compte, ce qui réduit l’impôt',
      body: [
        'Le salaire de base et la plupart des indemnités en espèces sont imposables. Certaines indemnités et avantages ont des exonérations spécifiques ou un traitement réduit selon l’ordonnance de l’impôt sur le revenu, et le fonds de prévoyance approuvé, la pension et certains crédits d’investissement/dons peuvent réduire l’obligation finale lorsqu’ils sont correctement réclamés dans la déclaration. Le statut de déclarant ou non-déclarant affecte surtout les taux de retenue sur beaucoup d’autres transactions ; pour le salaire, le calcul par tranches est le cœur.',
      ],
    },
    {
      heading: 'Estimez puis vérifiez',
      body: [
        'Le calculateur d’impôt sur le salaire du Pakistan sur ToolKoraHub estime la retenue mensuelle à partir de votre salaire mensuel en utilisant les tranches salariales de l’année fiscale 2026-27 (loi de finances 2026, vérifiée pour la dernière fois le 2026-12-27). Les tranches sont révisées dans les budgets, considérez donc le résultat comme une estimation de planification et vérifiez-le avec votre fiche de paie et le tableau des tranches de la FBR pour l’année fiscale concernée. Ce guide est une information générale, pas un conseil fiscal pour votre cas concret.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Les cinq choses dont chaque facture a besoin',
      body: [
        'Une facture professionnelle contient : votre nom ou nom commercial et vos coordonnées, le nom du client, un numéro de facture unique, la date d’émission et la date d’échéance du paiement, et une liste détaillée du travail avec quantité, tarif et montant par ligne. Ajoutez le total, toute taxe ou remise sur sa propre ligne, et des instructions de paiement claires (banque, portefeuille ou lien de paiement). L’absence d’instructions de paiement est la raison la plus courante pour laquelle un travail terminé est payé en retard.',
        'Numérotez les factures en séquence (par exemple INV-001, INV-002) et ne réutilisez jamais un numéro, même pour une facture annulée. Les numéros séquentiels rendent vos registres, votre déclaration fiscale et le suivi avec les clients faciles à auditer.',
      ],
    },
    {
      heading: 'Dates d’échéance, acomptes et paiement en retard',
      body: [
        'Indiquez la date d’échéance comme une date de calendrier, pas seulement « Net 30 », pour qu’il n’y ait pas de discussion sur le moment où le délai a commencé à courir. Pour les nouveaux clients, un acompte de 50 % avant de commencer le travail est une pratique normale pour les indépendants au Pakistan et protège les deux parties. Si le paiement tarde, envoyez un rappel poli avec la facture jointe à nouveau ; la plupart des paiements en retard sont un oubli, pas un refus.',
      ],
    },
    {
      heading: 'Faites-la gratuitement dans votre navigateur',
      body: [
        'Le centre générateur de factures sur ToolKoraHub réunit des outils de facture, de reçu et de devis qui fonctionnent dans votre navigateur sans inscription ni envois, de sorte que les noms des clients et les montants restent sur votre appareil. Vérifiez le total, la ligne de taxe et les coordonnées bancaires une fois avant d’envoyer, et gardez une copie de chaque facture que vous émettez. Ce guide est une information générale, pas un conseil fiscal ni juridique ; confirmez le traitement fiscal de vos revenus avec les indications de la FBR ou un comptable.',
      ],
    },
  ],
};
