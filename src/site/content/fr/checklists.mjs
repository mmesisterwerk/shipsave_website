export default {
  "code": {
    "title": "Partir du message affiché en boutique",
    "steps": [
      "Rédigez la phrase qui figurera sur la bannière. « 10 % sur les sacs à dos et livraison standard offerte dès 80 € » laisse une question en suspens. Faut-il acheter 80 € de sacs à dos ou le reste du panier compte-t-il aussi ? Précisez les articles concernés.",
      "Si vous accordez la remise dès 60 € et la livraison dès 80 €, essayez un panier de 70 €. Entre les deux seuils, seul le prix des articles doit baisser. Les frais de port restent dus.",
      "Préparez un deuxième panier du même montant avec des articles différents. Vérifiez le détail des prix et les frais de port séparément. Une remise trop élevée sur les produits pourrait masquer une erreur sur la livraison."
    ]
  },
  "help": {
    "title": "Retrouver le profil qui fait disparaître un tarif",
    "steps": [
      "Retirez les codes et saisissez une adresse complète. Si le tarif manque déjà, vérifiez le profil d’expédition du produit, la zone desservie et les conditions de poids ou de prix. Une remise ne peut rendre disponible un service absent.",
      "Commencez par un seul produit physique en stock dans un établissement qui dessert cette adresse. Ajoutez les autres articles un à un. Dès que la liste des tarifs change, vérifiez le profil du dernier article ajouté.",
      "Pour un tarif calculé par le transporteur, essayez deux codes postaux de la même zone avec un colis identique. Relevez le libellé exact du service et son prix avant d’appliquer le code."
    ]
  },
  "express": {
    "title": "Vérifier les cas limites avant de communiquer",
    "steps": [
      "Repérez la destination où la livraison standard coûte le plus cher et celle où l’express coûte le moins cher. Comparez les tarifs pour un même colis. Recommencez avec un colis plus lourd pour repérer un éventuel changement de tranche.",
      "Fixez le plafond au tarif standard exact. Retirez le code et faites un deuxième essai avec un plafond inférieur d’un centime. Seul le premier essai doit rendre la livraison gratuite. Choisissez un service habituellement payant.",
      "Essayez une adresse sans livraison standard. Si la règle vise exclusivement ce service, l’express reste payant. Indiquez dans votre offre les zones où les clients ne pourront pas en bénéficier."
    ]
  },
  "margin": {
    "title": "Trouver un seuil adapté à votre assortiment",
    "steps": [
      "Choisissez trois commandes courantes. Pour chacune, déduisez le coût d’achat des produits du chiffre d’affaires hors taxes, puis divisez le résultat par ce même chiffre d’affaires. Pour rester prudent, retenez la marge la plus basse.",
      "Distinguez les coûts fixes par colis des commissions proportionnelles. Ajoutez le coût fixe de l’emballage au montant à couvrir. Pour une commission en pourcentage, vérifiez sur quelle base votre prestataire de paiement la calcule.",
      "Comparez une commande au seuil exact avec une autre légèrement supérieure. Si le produit ajouté nécessite un second colis, les frais supplémentaires peuvent absorber toute la marge dégagée. Envisagez alors de limiter l’offre à certaines collections."
    ]
  },
  "welcome": {
    "title": "Vérifier les bénéficiaires de l’offre de bienvenue",
    "steps": [
      "Définissez ce qu’est une première commande pour votre boutique. Pour les profils sans commande enregistrée, essayez un segment Shopify avec la condition `number_of_orders = 0`. Contrôlez ses membres avant de lui associer la remise.",
      "Utilisez une fiche existante sans achat et une autre avec un historique de commandes. L’aperçu illustre le fonctionnement de la règle. Saisissez les coordonnées de test au paiement pour voir quel profil Shopify reconnaît.",
      "Essayez ensuite le parcours d’un visiteur sans fiche client. Son cas diffère de celui d’un profil existant sans commande. Si une connexion est nécessaire, expliquez cette étape dans le message de bienvenue."
    ]
  },
  "link": {
    "title": "Le lien ouvre la bonne page, mais la remise manque",
    "steps": [
      "Ouvrez le lien d’origine en navigation privée. Ajoutez un article éligible une fois sur la page, puis vérifiez au paiement si vous devez encore saisir le code. Une redirection réussie confirme seulement que la destination est correcte.",
      "Envoyez-vous le courriel définitif avec le suivi des clics activé. Suivez le lien depuis votre messagerie et poursuivez sur le même appareil. Passer du navigateur intégré à un autre navigateur peut ouvrir une nouvelle session.",
      "Comparez le lien initial à celui du message reçu. Si le code a disparu, vérifiez le champ du modèle. Si le code arrive chez Shopify mais est refusé, contrôlez les dates et le contenu du panier."
    ]
  },
  "bulk": {
    "title": "Préparer l’impression de 1 000 bons de réduction",
    "steps": [
      "Regroupez les bons selon leurs conditions réelles. Un seul lot suffit si le montant, les dates et les critères d’attribution sont identiques. Créez des lots distincts pour des publics ou des périodes différents. Le préfixe facilite le repérage sans restreindre les bénéficiaires.",
      "Donnez au lot un nom compréhensible dans plusieurs mois. Indiquez le canal, la quantité et la date d’expiration sur le bon de commande. Attendez la confirmation de la création et vérifiez que le nombre de codes uniques exportés correspond au tirage.",
      "Demandez un bon à tirer avec la première et la dernière ligne. Contrôlez les traits d’union, les zéros en tête et les caractères qui se ressemblent. Retirez tout code consommé lors d’une commande test et ajustez la quantité à imprimer."
    ]
  },
  "csv": {
    "title": "Rapprocher trois fichiers CSV",
    "steps": [
      "Exportez le lot complet. Téléchargez ensuite séparément les codes utilisés et les codes inutilisés. Effacez le texte de recherche avant chaque export filtré pour inclure toutes les lignes correspondant au statut.",
      "Comptez les valeurs distinctes de la colonne des codes et comparez ce nombre à celui des lignes, hors en-tête. Recherchez chaque code du fichier complet dans les deux autres fichiers. À un instant donné, il doit figurer dans un seul des deux.",
      "Une commande passée entre les téléchargements peut créer un écart. Actualisez la liste et recommencez à un moment plus calme. Conservez la date, l’heure et les filtres avec le fichier retenu pour la distribution."
    ]
  },
  "products": {
    "title": "Choisir entre une sélection de produits et une collection",
    "steps": [
      "Sélectionnez les produits pour une liste fixe, par exemple trois sacs à dos en déstockage. Pour une opération saisonnière dont la gamme évolue, privilégiez une collection. Contrôlez les variantes incluses.",
      "Choisissez deux articles de prix voisins, l’un éligible et l’autre exclu. Remplacez le premier par le second en conservant suffisamment d’autres articles éligibles pour atteindre le minimum. Vérifiez les lignes qui bénéficient de la remise.",
      "Ajoutez les deux articles ensemble et observez la répartition d’une remise fixe. Retirez ensuite tous les produits éligibles. L’article exclu qui reste doit conserver son prix et perdre tout avantage de livraison lié à la sélection."
    ]
  },
  "newsletter": {
    "title": "Conserver le bon code lors d’une relance",
    "steps": [
      "Préparez une copie de travail avec deux colonnes essentielles, l’identifiant stable du contact et le code attribué. Triez les lignes entières. Trier uniquement les codes risque de modifier les attributions déjà communiquées.",
      "Testez le modèle avec un champ rempli puis vide. Décidez si vous préférez suspendre les envois sans code ou prévoir un texte de remplacement. Vérifiez que le bouton et le corps du message utilisent le même code.",
      "Envoyez une relance à la même adresse interne. Elle doit reprendre le code initial. Si le premier envoi a échoué, vérifiez la validité du code avant d’en attribuer un autre."
    ]
  },
  "customers": {
    "title": "Réserver un geste commercial à la bonne personne",
    "steps": [
      "Pour un incident isolé, sélectionnez directement la fiche client. Pour une offre récurrente destinée à un groupe dont les membres évoluent, préférez un segment. Vérifiez les bénéficiaires avant l’activation.",
      "En cas d’homonymie, contrôlez la fiche dans Shopify. Choisissez un code neutre sans donnée personnelle. Limitez les bénéficiaires dans la remise elle-même pour éviter qu’un transfert du message profite à un tiers.",
      "Fixez une date de fin et une seule utilisation au total. Essayez le profil autorisé puis un profil exclu sans finaliser de commande. Vérifiez la différence avant d’envoyer le message."
    ]
  },
  "limits": {
    "title": "Choisir la bonne limite d’utilisation",
    "steps": [
      "Pour un lot unique à gagner, une seule utilisation au total suffit. Pour les 100 premiers acheteurs, associez un plafond global à une utilisation par client. Prévoyez le cas d’un second achat par la même personne.",
      "Pour réserver une possibilité à chaque destinataire, distribuez des codes individuels à usage unique. Conservez les attributions séparément. Le statut indique si le code a servi, sans révéler à qui il était initialement destiné.",
      "Finalisez une commande test et recommencez un paiement avec le même code. La saisie dans le panier vérifie les conditions du moment. Le deuxième essai après la commande permet de vérifier le blocage."
    ]
  },
  "creator": {
    "title": "Préparer une fiche pour chaque partenaire",
    "steps": [
      "Indiquez le code exact, la collection, les dates avec le fuseau horaire et les exceptions de livraison. Ajoutez un exemple d’achat éligible et un autre juste en dessous du seuil pour faciliter les réponses aux questions.",
      "Pour une publication publique, choisissez un code commun par partenaire. Pour un nombre limité de bénéficiaires, créez un lot distinct. Utilisez des préfixes différents si vous rapprochez les résultats à la main.",
      "Convenez d’une période de suivi et notez la date réelle de publication. Si un partenaire commence deux jours plus tard, comparez des durées identiques et relevez le nombre de codes effectivement distribués."
    ]
  },
  "schedule": {
    "title": "Fixer la dernière minute de validité",
    "steps": [
      "Placez-vous du côté de l’acheteur. Si l’offre inclut le dimanche à 23 h 59, le premier instant exclu est le lundi à minuit. Vérifiez le fuseau horaire de la boutique.",
      "Consultez ensemble les offres actives et programmées. Une opération quotidienne et une promotion du week-end peuvent se chevaucher pendant une seule minute. Contrôlez les horaires enregistrés avant d’annoncer la relève.",
      "Testez le même panier juste avant et après le changement. Actualisez la page de paiement entre les essais. Un onglet resté ouvert peut encore afficher le montant calculé avant la fin de l’offre."
    ]
  },
  "debug": {
    "title": "Isoler la cause en ne changeant qu’un paramètre",
    "steps": [
      "En cas de refus immédiat, comparez le code reçu avec celui de l’interface d’administration, caractère par caractère. Vérifiez le fuseau horaire, les dates et les utilisations restantes. Une remise programmée peut déjà figurer dans la liste.",
      "Si le code passe mais que le montant semble incorrect, retirez les articles exclus. Retrouvez la base du pourcentage. Une économie de 6 € sur un panier de 80 € peut être exacte si seuls 60 € donnent droit aux 10 %.",
      "Réintroduisez les articles et les autres codes un à un. Si le deuxième code déclenche le problème, vérifiez les deux règles de cumul. Si le résultat dépend de l’adresse, contrôlez la zone d’expédition et ses tarifs."
    ]
  },
  "stack": {
    "title": "Vérifier les catégories de remise dans les deux sens",
    "steps": [
      "Notez pour chaque remise si elle concerne les produits, la commande ou la livraison. Un même code peut couvrir plusieurs catégories. Vérifiez que la deuxième remise accepte les catégories de la première, puis faites le contrôle inverse.",
      "Essayez chaque code séparément sur le même panier. Relevez les prix des articles et les frais de port. Si un code échoue déjà seul, vérifiez les critères d’admissibilité avant de modifier le cumul.",
      "Appliquez les deux codes et cherchez une éventuelle promotion automatique. Vérifiez si la deuxième remise porte sur les articles ou sur le sous-total déjà réduit. Les économies cumulées peuvent différer de la somme des deux essais."
    ]
  }
};
