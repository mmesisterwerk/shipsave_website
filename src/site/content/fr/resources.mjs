export default {
  "hub": "Outils",
  "tests": "Tests de paiement",
  "about": "À propos de DealDuo",
  "hubIntro": "Préparez vos promotions Shopify avec neuf outils et comparatifs gratuits. Les calculs se font dans votre navigateur.",
  "testsIntro": "Cinq essais dans une boutique de développement Shopify montrent les totaux au paiement et les cas de refus d’un code.",
  "aboutIntro": "boncici ecom développe DealDuo en Allemagne. Nous voulons permettre aux commerçants de vérifier l’effet d’un code avant d’envoyer leur campagne.",
  "owner": "Développement et rédaction",
  "method": "Notre méthode de test",
  "methodText": "Dans une boutique de développement Shopify, nous préparons une offre à prix connus. Nous comparons les totaux avec et sans code, modifions une condition puis contrôlons séparément les articles et le port. Des commandes simulées permettent de tester les utilisations. Les tableaux en euros ne contiennent aucune donnée client.",
  "testNote": "Ces résultats concernent la configuration testée. Les profils d’expédition, les groupes de clients et les autres remises peuvent modifier vos résultats.",
  "readTest": "Voir le test",
  "details": "En détail",
  "use": "Essayer",
  "readAlso": "Pour aller plus loin",
  "findings": {
    "bulk": "Quatre lots ont donné 2 503 codes distincts. Après une interruption, 251 des 252 derniers codes étaient confirmés. Après reprise, le fichier contenait exactement 252 codes uniques. Nous avons vérifié dix exports CSV.",
    "shipping": "Pour 100 € d’articles et 10 € de remise, DHL Paket coûtait 6,49 €. Le libellé « DHL Paket » a fonctionné. Avec le titre incluant le transporteur, le port restait payant. Même résultat avec un plafond inférieur d’un centime.",
    "stack": "Deux remises cumulables ont ramené la commande à 49,99 €. Le changement de profil a retiré exactement les 5 € du segment. L’autre remise est restée. Lors d’un essai séparé, deux remises incompatibles ne se sont pas cumulées.",
    "limits": "Une commande simulée par grand lot. Shopify a refusé le code utilisé puis accepté un autre code du même lot. Le compteur a suivi avec un décalage. La clôture des lots a aussi bloqué les codes inutilisés.",
    "products": "Avec 10 % dès 60 € et le port offert dès 80 €, seuls les articles éligibles comptaient. L’accessoire à 24,90 € n’a pas aidé à atteindre le seuil. Une deuxième unité éligible a rendu la livraison express gratuite."
  },
  "copy": "Copier",
  "copied": "Copié",
  "next": "Nouveau code",
  "download": "Télécharger le CSV",
  "prefixHint": "1 à 10 lettres (A–Z) ou chiffres",
  "local": "Les codes sont générés dans le navigateur. Activez-les dans Shopify avant diffusion. Aucun contrôle des codes existants n’est effectué.",
  "blank": "Vérifiez les valeurs signalées.",
  "postage": "Frais de port",
  "margin": "Marge avant remise",
  "target": "Montant à conserver",
  "impossible": "La marge doit dépasser la remise.",
  "accepted": "Accepté",
  "excluded": "Refusé",
  "required": "Montant minimum de commande",
  "eligible": "Articles éligibles",
  "paid": "Autres articles",
  "need": "Que préparez-vous ?",
  "simple": "Un code pour tous les clients",
  "advanced": "Tarif de livraison précis, plafond ou pays de destination",
  "audience": "Clients, segments ou marchés précis",
  "threshold": "Seuil distinct pour la livraison offerte",
  "currencies": "Montant de réduction par devise",
  "longer": "Plus de 7 jours d’utilisations ou de 14 jours de commandes",
  "exportExisting": "Exporter une série existante au format CSV",
  "simultaneous": "Campagnes simultanées",
  "listOnly": "Importer des codes existants",
  "basic": "Deux remises distinctes",
  "auto": "Cumul automatique",
  "nativeTip": "Dans Shopify, autorisez le cumul sur chacune des deux remises.",
  "autoTip": "La fiche indique un cumul automatique des remises sur les produits, la commande et la livraison.",
  "listTip": "La fiche mentionne la création de codes uniques et l’import de listes existantes.",
  "comboTip": "Un code associe la remise à une règle de livraison. DealDuo propose aussi des lots de 1 000 codes maximum.",
  "pages": {
    "bulk": {
      "slug": "codes-promo-en-lot",
      "title": "Générateur de codes promo Shopify par lot",
      "intro": "Générez jusqu’à 1 000 codes distincts avec un préfixe commun. Téléchargez la liste CSV pour votre campagne.",
      "tip": "Attendez leur activation avant impression. Avec DealDuo Pro, définissez les règles par lot et suivez les utilisations."
    },
    "combo": {
      "slug": "remise-livraison-offerte",
      "title": "Calculer une remise avec livraison offerte sur Shopify",
      "intro": "Comparez les totaux en livraison standard et express avec le même code. Ici, seule la livraison standard est offerte.",
      "tip": "Le client économise la remise et le tarif standard. En express, il paie le plein tarif en plus du montant réduit des articles."
    },
    "generator": {
      "slug": "generateur-code-promo",
      "title": "Générateur gratuit de code promo Shopify",
      "intro": "Créez un code avec le préfixe de votre choix. Copiez-le dans votre remise Shopify ou générez une autre version.",
      "tip": "Le préfixe identifie l’offre. Pour un code à usage unique, limitez le nombre d’utilisations à une dans Shopify."
    },
    "csv": {
      "slug": "export-csv",
      "title": "Tester un export CSV de codes promo Shopify",
      "intro": "Filtrez un lot de démonstration par statut et téléchargez les lignes correspondantes pour vérifier le format avant import.",
      "tip": "Ouvrez le fichier en UTF-8 avec le point-virgule comme séparateur. Un code inutilisé a pu être envoyé par courriel."
    },
    "products": {
      "slug": "remise-produit",
      "title": "Remise produit dans un panier mixte Shopify",
      "intro": "Appliquez 10 % aux seuls produits sélectionnés. Comparez deux règles de livraison avec des articles exclus.",
      "tip": "La règle stricte exclut la gratuité si un autre article est présent. Avec un seuil, seuls les articles éligibles comptent. La remise reste limitée à ces articles."
    },
    "compare": {
      "slug": "comparatif-applications",
      "title": "Comparatif des applications de remise Shopify",
      "intro": "Comparez Shopify, DealDuo, OneCode et Bulk Discount Code Bot pour quatre besoins courants de votre boutique.",
      "tip": "Les fonctions des autres applications proviennent des fiches citées. Nous ne les avons pas testées. Vérifiez les tarifs et les conditions auprès de chaque éditeur."
    },
    "shipping": {
      "slug": "calcul-livraison-offerte",
      "title": "Calcul du seuil de livraison offerte sur Shopify",
      "intro": "Quel panier faut-il pour conserver le montant souhaité après remise et livraison ? Calculez le seuil à partir de vos frais.",
      "tip": "Divisez la somme du port et du montant souhaité par le taux de marge diminué du taux de remise. Utilisez des valeurs hors taxes et ajoutez vos autres frais à l’objectif."
    },
    "plans": {
      "slug": "free-ou-pro",
      "title": "DealDuo Free ou Pro pour votre boutique",
      "intro": "Choisissez votre prochaine campagne et comparez les tarifs prévus dans la devise de facturation de votre boutique.",
      "tip": "Free convient aux offres successives qui utilisent les fonctions incluses. Un seuil de livraison distinct ou une clientèle ciblée nécessite Pro, même pour un seul code. Le prix dépend de la devise de facturation Shopify de la boutique, quelle que soit la devise du passage en caisse."
    },
    "newsletter": {
      "slug": "codes-newsletter",
      "title": "Préparer les codes Shopify de votre newsletter",
      "intro": "Combien de nouveaux codes faut-il ? Déduisez les doublons et les destinataires ayant déjà reçu un code.",
      "tip": "Comptez les attributions existantes après dédoublonnage. Réutilisez le code initial de chaque contact pour une relance."
    }
  },
  "csvCode": "Code",
  "redemptions": "Utilisations",
  "csvUsed": "Utilisé",
  "csvUnused": "Non utilisé",
  "contactTitle": "Contacter l’équipe DealDuo",
  "hubTitle": "Outils de promotion pour Shopify",
  "testsTitle": "Cinq tests de paiement sur Shopify",
  "reportTitles": {
    "bulk": "2 503 codes de réduction et dix fichiers CSV",
    "shipping": "DHL Paket et le plafond de 6,49 €",
    "stack": "Deux réductions et un changement de client",
    "limits": "Peut-on réutiliser le même code ?",
    "products": "Quels articles comptent pour la livraison offerte ?"
  },
  "batches": "Lots de 1 000 codes maximum",
  "match": "Solution suggérée"
};
