export default {
  "code": [
    {
      "q": "Faut-il saisir deux codes ?",
      "a": "Un code combiné DealDuo déclenche les deux avantages dès que leurs conditions respectives sont remplies."
    },
    {
      "q": "Le montant fixe est-il déduit par article ?",
      "a": "Dans cet exemple, les 10 € sont déduits une seule fois par commande, même pour deux sacs."
    },
    {
      "q": "Quand la livraison offerte automatique suffit-elle ?",
      "a": "Quand les acheteurs sans code doivent aussi en profiter dès le seuil atteint."
    }
  ],
  "help": [
    {
      "q": "Pourquoi le tarif manque-t-il avant la saisie de l’adresse ?",
      "a": "Les tarifs dépendent de la zone. Renseignez d’abord l’adresse de livraison complète."
    },
    {
      "q": "Que révèle un essai sans code ?",
      "a": "Si le tarif manque toujours, vérifiez le profil d’expédition, le poids et le stock."
    },
    {
      "q": "Pourquoi un article supplémentaire change-t-il les options ?",
      "a": "Il peut dépendre d’un autre profil ou faire passer le colis dans une autre tranche de poids."
    }
  ],
  "express": [
    {
      "q": "Comment garder la livraison express payante ?",
      "a": "Sélectionnez le tarif standard par son nom et testez une adresse desservie uniquement en express."
    },
    {
      "q": "Le tarif égal au plafond est-il inclus ?",
      "a": "Oui, un tarif de 5 € respecte un plafond de 5 €."
    },
    {
      "q": "Déduit-on 5 € d’un tarif de 6 € ?",
      "a": "Non. Au-delà du plafond de 5 €, les 6 € restent dus."
    }
  ],
  "margin": [
    {
      "q": "Quels frais inclure ?",
      "a": "Comptez le transport, l’emballage et la préparation de chaque commande."
    },
    {
      "q": "Et si un second colis est nécessaire ?",
      "a": "Refaites le calcul avec les deux colis. La marge de l’article ajouté risque de ne pas couvrir le surcoût."
    },
    {
      "q": "Que signifie une marge restante négative ?",
      "a": "Avec ces hypothèses, augmenter le panier ne couvrira pas les coûts fixes. Réduisez la remise ou changez la sélection."
    }
  ],
  "welcome": [
    {
      "q": "Comment trouver les profils sans achat ?",
      "a": "Filtrez les clients Shopify sur zéro commande et vérifiez les membres du segment."
    },
    {
      "q": "Une utilisation par client suffit-elle pour une première commande ?",
      "a": "Non. Un client fidèle peut utiliser ce code pour la première fois."
    },
    {
      "q": "Comment tester le paiement en tant qu’invité ?",
      "a": "Essayez une nouvelle adresse e-mail, puis un profil existant sans achat."
    }
  ],
  "link": [
    {
      "q": "Où placer le code dans le lien ?",
      "a": "Juste après /discount/. Le paramètre redirect contient la destination."
    },
    {
      "q": "Comment vérifier la redirection ?",
      "a": "Ouvrez le courriel définitif dans une nouvelle session et vérifiez la remise au paiement."
    },
    {
      "q": "Faut-il aussi afficher le code en clair ?",
      "a": "Oui, cela aide les personnes qui poursuivent leur achat sur un autre appareil."
    }
  ],
  "bulk": [
    {
      "q": "Peut-on répartir 1 500 codes ?",
      "a": "Oui. Créez deux lots de 1 000 et 500 codes avec les mêmes règles."
    },
    {
      "q": "Comment reprendre un lot interrompu ?",
      "a": "Ouvrez le lot existant, actualisez son état et reprenez la création si nécessaire."
    },
    {
      "q": "Combien de codes puis-je imprimer ?",
      "a": "Uniquement les codes confirmés et disponibles. Écartez les réservations et les codes utilisés pour les tests."
    }
  ],
  "csv": [
    {
      "q": "L’export se limite-t-il à la page affichée ?",
      "a": "Il comprend tous les résultats correspondant à la recherche et aux filtres actifs."
    },
    {
      "q": "Comment garder les zéros en tête ?",
      "a": "Importez la colonne des codes au format texte avant toute conversion automatique."
    },
    {
      "q": "Pourquoi manque-t-il des lignes dans l’export complet ?",
      "a": "Effacez la recherche et le filtre de statut, puis actualisez le lot avant l’export."
    }
  ],
  "products": [
    {
      "q": "Les articles exclus comptent-ils pour le minimum ?",
      "a": "Seul le montant des articles sélectionnés avant remise compte."
    },
    {
      "q": "Combien de collections puis-je sélectionner ?",
      "a": "Jusqu’à 100. Il suffit que le produit appartienne à l’une d’elles."
    },
    {
      "q": "Les variantes sont-elles incluses ?",
      "a": "Oui, sélectionner un produit inclut toutes ses variantes."
    }
  ],
  "newsletter": [
    {
      "q": "Puis-je reprendre le même code dans une relance ?",
      "a": "Oui. Gardez l’attribution initiale et tenez compte des codes déjà utilisés."
    },
    {
      "q": "Quel champ associer à ma liste de diffusion ?",
      "a": "Attribuez un seul code à chaque identifiant de contact stable."
    },
    {
      "q": "Quel contrôle avant l’envoi général ?",
      "a": "Vérifiez pour deux destinataires tests que le code affiché correspond à celui du lien."
    }
  ],
  "customers": [
    {
      "q": "Que faire en cas d’homonymie ?",
      "a": "Vérifiez la fiche client dans Shopify avant d’enregistrer la remise."
    },
    {
      "q": "Faut-il appartenir à tous les segments ?",
      "a": "L’appartenance à un seul des segments sélectionnés suffit."
    },
    {
      "q": "Le brouillon conserve-t-il les clients individuels ?",
      "a": "Sélectionnez-les de nouveau à l’ouverture du brouillon."
    }
  ],
  "limits": [
    {
      "q": "Comment limiter l’offre à 100 commandes ?",
      "a": "Fixez à 100 le nombre total d’utilisations du code commun."
    },
    {
      "q": "Une personne peut-elle utiliser deux codes du lot ?",
      "a": "Oui, sur deux commandes distinctes avec deux codes valides différents."
    },
    {
      "q": "Quand vérifier le blocage ?",
      "a": "Finalisez une commande test et réessayez le même code lors d’un nouveau paiement."
    }
  ],
  "creator": [
    {
      "q": "Quand un code par créateur suffit-il ?",
      "a": "Pour une publication publique, un code partagé propre à chaque partenaire suffit souvent."
    },
    {
      "q": "Comment calculer le taux d’utilisation ?",
      "a": "Divisez les utilisations par le nombre de codes réellement distribués et multipliez par 100."
    },
    {
      "q": "Comment comparer des lancements décalés ?",
      "a": "Comparez par exemple les sept jours suivant chaque publication."
    }
  ],
  "schedule": [
    {
      "q": "Comment inclure tout le dimanche ?",
      "a": "Fixez la fin au lundi à 00 h 00 dans le fuseau horaire de la boutique."
    },
    {
      "q": "Deux offres peuvent-elles se succéder sans interruption ?",
      "a": "Oui, la suivante peut commencer à l’heure exacte où la précédente se termine."
    },
    {
      "q": "Comment arrêter une offre plus tôt ?",
      "a": "Choisissez l’heure actuelle comme fin et enregistrez la modification."
    }
  ],
  "debug": [
    {
      "q": "Pourquoi manque-t-il exactement les frais de port ?",
      "a": "Vérifiez le mode de livraison sélectionné et le seuil de gratuité."
    },
    {
      "q": "Pourquoi économiser 6 € au lieu de 8 € ?",
      "a": "Une remise de 10 % sur 60 € d’articles éligibles donne 6 €, même pour un panier de 80 €."
    },
    {
      "q": "Que transmettre à l’assistance ?",
      "a": "Indiquez le tarif, l’heure et les totaux avant et après. Masquez les données personnelles et les codes valides."
    }
  ],
  "stack": [
    {
      "q": "Où autoriser le cumul ?",
      "a": "Vérifiez les catégories de remise permises dans les deux offres."
    },
    {
      "q": "Pourquoi le cumul échoue-t-il pour un seul profil ?",
      "a": "Une offre peut être réservée à un segment précis."
    },
    {
      "q": "Une remise automatique peut-elle intervenir ?",
      "a": "Oui. Repérez les remises qui apparaissent avant la saisie des codes."
    }
  ]
};
