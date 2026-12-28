export const appDescription = "DealDuo est une application Shopify en cours de développement. Un seul code permettra de cumuler une réduction en pourcentage ou d’un montant fixe sur la commande et la livraison offerte pour les modes choisis. Le simulateur gratuit est déjà accessible sans installation.";
export const appTitle = "Application Shopify pour cumuler remise et livraison offerte";
export const updates = [
  {
    "key": "code",
    "title": "Cumuler les réductions Shopify ou choisir un code unique ?",
    "metaTitle": "Cumul des réductions Shopify ou code unique ?",
    "intro": "Shopify permet de cumuler des réductions compatibles sur la commande et la livraison. Pour conditionner les deux avantages à la saisie du même code, une application peut réunir les deux types de réduction.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Un bon de réduction et un camion coché illustrent les deux avantages."
    },
    "sources": [
      {
        "label": "Aide Shopify sur le cumul des réductions",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-combinations"
      },
      {
        "label": "Documentation Shopify sur les réductions créées par une application (en anglais)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "La réduction s’applique mais la livraison reste payante ? Vérifiez que le tarif choisi est disponible à cette adresse et couvert par l’offre. Testez ensuite le minimum d’achat sans autre code.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Une loupe près d’un camion illustre la vérification du mode de livraison."
    },
    "sources": [
      {
        "label": "Aide Shopify sur la livraison gratuite",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Aide Shopify sur le cumul des réductions",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-livraison-offerte-exclure-express",
    "kicker": "Modes de livraison",
    "title": "Comment offrir uniquement la livraison standard sur Shopify ?",
    "metaTitle": "Livraison offerte sur Shopify hors express",
    "description": "Fixez un plafond dans Shopify et repérez les zones où le prix seul ne permet pas de garder la livraison express payante.",
    "teaser": "Un plafond suffit-il pour exclure l’express dans toutes vos zones ?",
    "intro": "Si l’express coûte toujours plus cher que la livraison standard, excluez de la réduction Shopify les tarifs supérieurs à un montant donné. Si les prix se chevauchent, il faut une règle par mode de livraison.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Choisir le plafond",
        "body": [
          "Comparez le tarif standard le plus élevé au tarif express le plus bas de toutes les zones concernées. Un plafond commun fonctionne uniquement si le premier est inférieur au second.",
          "Pour un tarif standard à 4,90 € et un express à 12,90 €, activez dans la réduction pour livraison gratuite l’exclusion des tarifs supérieurs à 5 €."
        ]
      },
      {
        "title": "Repérer les exceptions",
        "body": [
          "Dans une autre zone, le standard coûte 6 € et un coursier express local facture 5 €. Avec un plafond de 6 €, les deux seraient offerts. Une règle ciblant le tarif le plus bas choisirait le coursier.",
          "Pour réserver la gratuité au standard, sélectionnez ce tarif par son nom. Cette option est prévue dans DealDuo."
        ]
      },
      {
        "title": "Vérifier au paiement",
        "body": [
          "Testez le même panier dans chaque zone. Pour 80 € d’achat et 10 % de réduction, comptez 72 € en standard gratuit et 84,90 € avec l’express à 12,90 €.",
          "Essayez aussi une adresse desservie uniquement en express. La remise sur la commande doit rester acquise et la livraison facturée en totalité."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Livraison standard incluse et livraison express avec supplément."
    },
    "sources": [
      {
        "label": "Aide Shopify sur la livraison gratuite",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Documentation Shopify sur les réductions créées par une application (en anglais)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "calcul-seuil-livraison-gratuite-remise",
    "kicker": "Rentabilité",
    "title": "Quel seuil de livraison gratuite fixer avec une remise ?",
    "metaTitle": "Calcul du seuil de livraison gratuite avec remise",
    "description": "Calculez le minimum d’achat sur Shopify selon vos coûts et votre marge. Comparez une remise de 10 % à une réduction fixe de 8 €.",
    "teaser": "Déterminez le panier nécessaire pour couvrir le port et conserver la contribution souhaitée.",
    "intro": "Divisez la somme du coût d’expédition et de la contribution souhaitée par le taux de marque diminué du pourcentage de remise. Partez des prix hors taxes avant remise et supposez un taux de marque constant.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Partir du coût réel",
        "body": [
          "Vous vendez 100 € des produits achetés 60 €. Votre marge brute représente 40 % du prix de vente. Après 10 % de remise, il reste 30 € avant expédition. Retenez le coût réel de l’envoi, même si vous facturez moins au client.",
          "Supposons que le port et l’emballage coûtent 5 € et que vous souhaitiez conserver 13 € par commande. Les autres charges variables sont exclues de l’exemple."
        ]
      },
      {
        "title": "Comparer les deux remises",
        "body": [
          "Avec 10 % de remise, le seuil est de **(5 € + 13 €) ÷ (0,40 − 0,10) = 60 €**. Sur 60 €, déduisez 36 € de marchandises, 6 € de remise et 5 € de port. Il reste 13 €.",
          "Pour une remise fixe de 8 €, ajoutez-la au numérateur. **(5 € + 13 € + 8 €) ÷ 0,40 = 65 €**. Le panier doit donc être supérieur de 5 €."
        ]
      },
      {
        "title": "Vérifier vos hypothèses",
        "body": [
          "Recommencez avec des produits moins rentables et incluez les frais de paiement et les retours prévisibles. Si la remise atteint ou dépasse le taux de marque, relever le seuil ne couvrira pas le port dans ce modèle.",
          "Adaptez le seuil hors taxes à l’affichage des prix de votre boutique. Le simulateur DealDuo compare les totaux clients sans connaître vos coûts d’achat."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Calculatrice et graphique en barres avec un seuil matérialisé par une ligne."
    },
    "sources": [
      {
        "label": "Shopify sur les frais de livraison et les marges (en anglais)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Aide Shopify sur la livraison gratuite",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-reduction-premiere-commande",
    "kicker": "Nouveaux clients",
    "title": "Réserver un code Shopify à la première commande",
    "metaTitle": "Réduction de bienvenue Shopify par segment de clientèle",
    "description": "Limitez le code de bienvenue aux clients sans commande et vérifiez si la livraison offerte leur est également réservée.",
    "teaser": "Pourquoi une utilisation par client n’exclut pas les clients fidèles.",
    "intro": "Créez un segment Shopify avec `number_of_orders = 0` et réservez la réduction à ce segment. Un client fidèle qui n’a jamais utilisé ce code respecte aussi la limite d’une utilisation par client.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Régler les deux critères",
        "body": [
          "Enregistrez le segment dans Clients et sélectionnez-le dans les conditions d’admissibilité de la réduction. Si nécessaire, limitez aussi l’utilisation à une fois par client.",
          "L’historique des commandes détermine qui est éligible. La limite fixe le nombre d’utilisations de cette réduction."
        ]
      },
      {
        "title": "À qui offrir la livraison ?",
        "body": [
          "Une offre automatique valable dans toute la boutique peut aussi profiter aux clients fidèles. Vérifiez donc les conditions de la réduction sur la livraison et autorisez le cumul des deux côtés.",
          "Un code commun simplifie la saisie. Vérifiez séparément que votre application accepte le segment choisi."
        ]
      },
      {
        "title": "Effectuer trois essais",
        "body": [
          "Utilisez deux profils avec le même panier et la même adresse. Au paiement, indiquez l’e-mail ou le numéro de téléphone associé à chaque profil. Avec le code, le nouveau client doit obtenir les deux avantages et l’ancien aucun.",
          "Testez aussi le nouveau profil sans code. Si la livraison est déjà gratuite, vérifiez que c’est bien votre intention avant l’envoi de la newsletter."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Profil client validé à côté d’un bon de première commande."
    },
    "sources": [
      {
        "label": "Aide Shopify sur les segments de clientèle et les liens de réduction",
        "href": "https://help.shopify.com/fr/manual/discounts/managing-discounts"
      },
      {
        "label": "Aide Shopify sur le cumul des réductions",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "creer-lien-reduction-shopify",
    "kicker": "Campagnes e-mail",
    "title": "Créer un lien de réduction Shopify vers une collection",
    "metaTitle": "Appliquer un code promo Shopify par lien",
    "description": "Créez un lien de réduction vers une collection Shopify, testez votre e-mail et identifiez la limite des codes créés par une application.",
    "teaser": "Dirigez vos clients vers une collection avec le code déjà appliqué.",
    "intro": "Copiez le lien de partage d’un code Shopify actif. Ajoutez `?redirect=/collections/sale` pour ouvrir la collection. Les conditions de la réduction restent applicables.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Construire le lien",
        "body": [
          "Dans Réductions, ouvrez le code enregistré et copiez le lien de partage. Remplacez le domaine, le code et le chemin de la collection par les vôtres.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Comprendre la portée du lien",
        "body": [
          "Un lien de partage transmet une seule réduction. La redirection choisit la page d’arrivée. Elle ne limite pas les produits éligibles et n’ajoute pas de remise sur la livraison.",
          "Pour un code créé par une application tierce, Shopify ne fournit pas ce lien dans son interface d’administration. Consultez les instructions de l’application. DUO10 sert ici d’exemple."
        ]
      },
      {
        "title": "Tester l’e-mail envoyé",
        "body": [
          "Ouvrez un e-mail de test sur votre téléphone dans une nouvelle session. Touchez le bouton, vérifiez la collection et ajoutez un article éligible.",
          "Saisissez l’adresse et vérifiez séparément la remise et les frais de livraison. Recommencez sans le lien dans une session vierge pour détecter les remises automatiques."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Un lien relie un e-mail à un bon de réduction."
    },
    "sources": [
      {
        "label": "Aide Shopify sur les segments de clientèle et les liens de réduction",
        "href": "https://help.shopify.com/fr/manual/discounts/managing-discounts"
      }
    ]
  }
];
