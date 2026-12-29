export default {
  "bulk": {
    "title": "Créer 1 000 codes de réduction uniques sur Shopify",
    "intro": "Avec DealDuo Pro, définissez les conditions une seule fois pour créer jusqu’à 1 000 codes distincts par lot.",
    "steps": [
      "Choisissez une réduction seule ou ajoutez la livraison offerte. Précisez la valeur, les produits et les dates.",
      "Indiquez le nombre de codes et un préfixe court. Attendez la confirmation de Shopify et vérifiez le total avant l’export."
    ],
    "sample": "Pour glisser une carte dans 300 colis, créez 300 codes commençant par MERCI. Imprimez un code différent sur chaque carte.",
    "caution": "Si le lot est incomplet, vérifiez quels codes existent déjà avant d’en générer d’autres."
  },
  "csv": {
    "title": "Exporter les codes de réduction Shopify au format CSV",
    "intro": "Téléchargez le lot entier pour vos archives ou sélectionnez uniquement les codes utiles à votre campagne.",
    "steps": [
      "Ouvrez le lot et filtrez les codes selon leur utilisation. Affinez les résultats dans le champ de recherche.",
      "Vérifiez le nombre de résultats et exportez la sélection au format CSV. Dans votre tableur, importez la colonne des codes au format texte."
    ],
    "sample": "Si 65 codes sur 200 ont servi, le fichier des codes inutilisés contient 135 lignes de données et une ligne d’en-tête.",
    "caution": "Un code inutilisé a peut-être déjà été envoyé. Consultez votre historique d’envoi avant de le réattribuer."
  },
  "products": {
    "title": "Limiter une réduction Shopify à des produits ou collections",
    "intro": "Seuls les articles sélectionnés comptent pour atteindre le montant minimum de votre offre.",
    "steps": [
      "Sélectionnez des produits, des variantes ou des collections dans l’éditeur. Ce choix est inclus dans Free.",
      "Avec Free, tous les articles doivent faire partie de la sélection pour que la livraison soit offerte. Avec Pro, vous pouvez définir à la place un seuil distinct pour les articles concernés."
    ],
    "sample": "Un sac à 60 € est éligible, une écharpe à 20 € est exclue. Malgré un total de 80 €, le panier reste sous le seuil de 70 € en sacs.",
    "caution": "Avec la règle de livraison la plus stricte, la réduction sur le sac peut rester valable même si la livraison est payante."
  },
  "newsletter": {
    "title": "Envoyer un code Shopify unique à chaque abonné",
    "intro": "Attribuez un code distinct à chaque abonné puis envoyez la newsletter depuis votre outil d’envoi habituel.",
    "steps": [
      "Supprimez les doublons de votre liste. Créez autant de codes que de destinataires et exportez le lot.",
      "Associez un code à chaque contact. Importez-le dans un champ personnalisé et insérez ce champ dans votre modèle."
    ],
    "sample": "Envoyez deux messages de test à vos propres adresses. L’offre doit être identique et les codes différents.",
    "caution": "Conservez la correspondance entre contacts et codes pour reprendre le code initial dans chaque relance."
  },
  "customers": {
    "title": "Réserver une réduction Shopify à un seul client",
    "intro": "Liez un geste commercial à la fiche du client concerné dans Shopify.",
    "steps": [
      "Avec Pro, ouvrez les conditions relatives aux clients et sélectionnez la bonne fiche. Shopify demande l’accès en lecture à l’installation.",
      "Limitez les utilisations. Testez le code au paiement avec un compte éligible puis avec un autre compte."
    ],
    "sample": "Après une livraison tardive, accordez 10 € sur la prochaine commande du client. Sélectionnez ce client et autorisez une seule utilisation.",
    "caution": "En cas d’homonymie, vérifiez la fiche dans Shopify. Le nom du client dans le code ne suffit pas à en réserver l’usage."
  },
  "limits": {
    "title": "Limiter un code Shopify à une seule utilisation",
    "intro": "Distinguez le nombre total d’utilisations de la limite par client ou par code du lot.",
    "steps": [
      "Fixez la limite totale à une utilisation pour réserver l’offre à la première commande. Pour une offre publique, vous pouvez choisir une utilisation par client.",
      "Créez un lot pour attribuer un code à usage unique à chaque carte ou message."
    ],
    "sample": "Pour 50 cartes, prévoyez 50 codes. Un seul code partagé limité à une utilisation au total serait épuisé dès le premier achat.",
    "caution": "Une personne disposant de deux codes différents du lot peut passer deux commandes."
  },
  "creator": {
    "title": "Gérer les codes Shopify de vos influenceurs",
    "intro": "Créez une offre par partenariat pour suivre les utilisations de chaque code séparément.",
    "steps": [
      "Choisissez un code facile à retenir. Précisez les produits mis en avant et la date de fin.",
      "Passez à Pro si les campagnes se chevauchent. Pour des codes individuels, exportez un lot distinct par partenaire."
    ],
    "sample": "LENA10 et MIKA10 offrent chacun 10 % sur les sacs. Comparez le nombre d’utilisations des deux codes.",
    "caution": "Un code peut circuler sur des sites de bons plans. Le nombre d’utilisations ne suffit pas pour mesurer les ventes supplémentaires du partenariat."
  },
  "schedule": {
    "title": "Programmer le début et la fin des réductions Shopify",
    "intro": "Préparez vos offres pour qu’elles démarrent à l’heure prévue, même en votre absence.",
    "steps": [
      "Définissez le début et la fin. Comparez le fuseau horaire de la boutique à celui de votre envoi programmé.",
      "Repérez les autres offres prévues sur ces dates. Avec Free, deux offres à code unique peuvent se suivre sans interruption."
    ],
    "sample": "L’offre du vendredi se termine samedi à 10 h. Celle du week-end commence samedi à 10 h. Free suffit.",
    "caution": "Minuit marque le début de la journée choisie. Pour inclure tout le dimanche, fixez la fin au lundi à 0 h."
  },
  "debug": {
    "title": "Pourquoi mon code de réduction Shopify ne marche-t-il pas ?",
    "intro": "Commencez avec un seul article éligible et retirez les autres réductions pour isoler le problème.",
    "steps": [
      "Vérifiez le code, la période et les utilisations restantes. Contrôlez ensuite le client et le sous-total des articles éligibles.",
      "Si seule la livraison offerte manque, saisissez une adresse. Vérifiez le tarif choisi et retirez les articles exclus pour refaire le test."
    ],
    "sample": "Avec 10 % de réduction et la livraison standard offerte, la livraison express reste payante. Sélectionnez la livraison standard et comparez les totaux.",
    "caution": "Les modifications et les utilisations récentes peuvent mettre du temps à apparaître. Actualisez la liste avant de créer un code de remplacement."
  },
  "stack": {
    "title": "Cumuler des réductions Shopify sans conflit",
    "intro": "Deux offres distinctes peuvent se cumuler si chacune autorise la catégorie de réduction de l’autre.",
    "steps": [
      "Ouvrez les deux offres et vérifiez les combinaisons admises pour les produits, la commande et la livraison.",
      "Testez chaque code séparément puis les deux ensemble. Comparez le prix des articles, le sous-total et les frais de livraison."
    ],
    "sample": "La réduction sur le produit doit autoriser les réductions sur la livraison, et réciproquement.",
    "caution": "Un code combiné DealDuo réunit deux avantages. Les règles de cumul restent applicables à toute réduction supplémentaire."
  }
};
