export const guideIndex = {
  "meta": {
    "title": "Guides Shopify sur les codes en série et la livraison",
    "description": "Découvrez comment créer des codes promo en série, les exporter au format CSV pour une newsletter et tester la livraison offerte sur Shopify."
  },
  "title": "Codes promo individuels et en série sur Shopify",
  "lead": "Découvrez comment créer des codes promo en série, les exporter au format CSV pour une newsletter et tester la livraison offerte sur Shopify.",
  "cta": {
    "title": "Simulez une commande",
    "text": "Comparez l’effet du code sur la livraison standard et la livraison express."
  }
};
export const guides = [
  {
    "key": "code",
    "slug": "code-promo-shopify-livraison-offerte",
    "icon": "copy",
    "kicker": "Cumul de réductions",
    "title": "Un seul code Shopify pour une réduction et la livraison offerte",
    "metaTitle": "Cumuler réduction et livraison offerte sur Shopify",
    "description": "Quand peut-on cumuler deux réductions sur Shopify ? Découvrez dans quels cas utiliser un seul code, exemple à l’appui.",
    "teaser": "Quand les options de Shopify suffisent-elles pour votre campagne e-mail et quand faut-il envisager une application ?",
    "datePublished": "2026-12-27",
    "readingMinutes": 2,
    "summary": [
      "La livraison offerte automatiquement peut s’appliquer sans le code reçu par e-mail.",
      "Un code unique permet de réserver les deux avantages aux clients qui l’utilisent."
    ],
    "sections": [
      {
        "title": "À qui offrir la livraison ?",
        "body": [
          "Supposons que vous offriez la livraison dès 60 € d’achat et 10 % de réduction supplémentaire aux abonnés de votre newsletter. Dans Shopify, configurez la gratuité automatique de la livraison et un code de réduction sur la commande. Autorisez le cumul pour les deux réductions et vérifiez le résultat au paiement.",
          "Si vous souhaitez réserver la livraison offerte aux clients qui utilisent DUO10, faites d’abord un essai **sans code**. Si la livraison est déjà gratuite, les clients en dehors de la campagne en profitent aussi."
        ]
      },
      {
        "title": "Associez les deux avantages au même code",
        "body": [
          "Une application peut regrouper plusieurs réductions sous un même code. Avec DealDuo, vous pouvez choisir la réduction sur la commande et les tarifs de livraison éligibles. Le client saisira le code une seule fois. La gratuité dépendra du mode de livraison choisi.",
          "Sur 80 € d’achat, une remise de 10 % représente 8 €. En ajoutant les 4,90 € de livraison standard offerts, l’économie atteint 12,90 €. Si seule la livraison standard est offerte, le client qui choisit l’express à 12,90 € paie 84,90 € avec le même code."
        ]
      },
      {
        "title": "Rédigez votre e-mail",
        "body": [
          "« Avec DUO10, profitez de 10 % de réduction et de la livraison standard offerte dès 60 € d’achat. Livraison express exclue. » Ajoutez les dates et les limites d’utilisation. Vérifiez les montants dans le [simulateur](/fr/#check)."
        ]
      }
    ],
    "sources": [
      {
        "label": "Centre d’aide Shopify sur le cumul des réductions (en anglais)",
        "href": "https://help.shopify.com/en/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "help",
    "slug": "probleme-livraison-offerte",
    "icon": "search",
    "kicker": "Aide au paiement",
    "title": "Pourquoi les frais de livraison sont-ils encore facturés ?",
    "metaTitle": "Livraison offerte sur Shopify : résoudre les problèmes",
    "description": "Le code réduit le montant de la commande, mais la livraison reste payante ? Vérifiez l’adresse, le sous-total, les noms des tarifs et les plafonds.",
    "teaser": "Quelques vérifications pour les tarifs manquants, le minimum d’achat et les frais de livraison express.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Vérifiez la destination et le nom du tarif",
        "body": [
          "Utilisez un article physique et une adresse complète pour afficher les tarifs de la zone. Comparez le nom affiché à celui que vous avez choisi. « DHL Standard » et « Standard » peuvent être deux tarifs distincts."
        ]
      },
      {
        "title": "Testez le seuil au centime près",
        "body": [
          "Fixez le minimum à 60 €. À 59,99 €, aucun avantage ne s’applique. À 60 €, la remise de 10 % ramène le sous-total à 54 €. Si la livraison standard est offerte, c’est aussi le montant à payer.",
          "Avec un plafond de 5 €, une livraison à 5 € est intégralement offerte. À 5,01 €, le client paie la totalité des frais de livraison."
        ]
      },
      {
        "title": "Testez séparément l’express et les autres offres",
        "body": [
          "Si l’express est la seule option, c’est aussi la moins chère. Pour toujours facturer l’express, sélectionnez le tarif standard par son nom.",
          "Retirez les autres codes et testez dans la devise de la boutique. En cas d’envois fractionnés, vérifiez chaque colis. Besoin d’aide ? [Contactez-nous](/fr/contact/) en précisant les montants et les noms des tarifs, sans transmettre de données clients."
        ]
      }
    ]
  }
];
