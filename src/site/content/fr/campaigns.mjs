export default {
  "report": {
    "slug": "analyser-codes-reduction-shopify",
    "title": "Comment analyser les codes de réduction Shopify",
    "metaTitle": "Codes de réduction Shopify et remboursements",
    "kicker": "Résultats",
    "intro": "Trois clients ont utilisé un code et payé 270 €. Une semaine plus tard, vous remboursez 30 €. Les paiements après remboursement s’élèvent à 240 €. Pour savoir quelle proportion de votre série a servi, consultez le nombre de codes utilisés.",
    "description": "Comparez les utilisations de codes et les paiements après remboursement. Distinguez les remises sur les produits de celles sur la livraison.",
    "sections": [
      {
        "id": "native",
        "title": "Où trouver les ventes par code dans Shopify",
        "body": [
          "Dans les rapports Shopify, recherchez les ventes par code de réduction. Choisissez les dates de la campagne et vérifiez si la ligne désigne une réduction ou un code individuel. Le rapport porte sur les articles concernés. Pour un sac à dos remisé et une gourde à plein tarif, le paiement couvre les deux articles même si seul le sac apparaît dans ce rapport.",
          {
            "note": "Une commande avec plusieurs réductions peut figurer sur plusieurs lignes. Vérifiez les numéros de commande avant d’additionner les résultats."
          }
        ]
      },
      {
        "id": "case",
        "title": "Trois commandes et un remboursement partiel",
        "body": [
          "Chaque code offre 10 % sur les produits ainsi que la livraison standard à 4,90 €. Les prix incluent les taxes. Seule la deuxième commande donne lieu à un remboursement partiel.",
          {
            "table": {
              "head": [
                "Code",
                "Produits",
                "Paiement",
                "Remboursement",
                "Solde"
              ],
              "rows": [
                [
                  "01",
                  "80 €",
                  "72 €",
                  "0 €",
                  "72 €"
                ],
                [
                  "02",
                  "100 €",
                  "90 €",
                  "30 €",
                  "60 €"
                ],
                [
                  "03",
                  "120 €",
                  "108 €",
                  "0 €",
                  "108 €"
                ],
                [
                  "Total",
                  "300 €",
                  "270 €",
                  "30 €",
                  "240 €"
                ]
              ]
            }
          },
          "Les remises initiales de 30 € sur les produits et de 14,70 € sur la livraison sont déjà déduites. Après remboursement, le paiement moyen est de 80 € par commande. Pour connaître le coût réel de la livraison, vérifiez la facture du transporteur."
        ]
      },
      {
        "id": "rates",
        "title": "Quelle proportion des codes a servi ?",
        "body": [
          "Sur dix codes créés, seuls six ont été distribués dans une [newsletter](guide:newsletter). Trois utilisations donnent deux taux selon la question posée.",
          {
            "table": {
              "head": [
                "Indicateur",
                "Calcul",
                "Taux"
              ],
              "rows": [
                [
                  "Part de la série utilisée",
                  "3 sur 10 créés",
                  "30 %"
                ],
                [
                  "Part des codes distribués utilisée",
                  "3 sur 6 envoyés",
                  "50 %"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Lire les résultats dans DealDuo",
        "body": [
          "Sélectionnez les dates selon le fuseau horaire de la boutique. DealDuo exclut les commandes annulées et rattache chaque remboursement à la date de la commande initiale. Relancez le rapport après la période de retour. Le CSV journalier regroupe les commandes, les paiements après remboursement, les deux remises initiales et les remboursements.",
          "Les deux premières commandes datent du même jour. Le CSV indique donc 132 € le premier jour et 108 € le second. Consultez le détail par code dans l’application. Si deux codes sont utilisés, chacun affiche le paiement entier. Le total ne le compte qu’une fois.",
          "Le suivi commence à la première consultation des statistiques. Une utilisation signalée en retard peut apparaître le lendemain. Un tiret indique une donnée manquante. Les chiffres du jour restent provisoires.",
          "Le classement Pro couvre toutes les utilisations depuis le début. Pour comparer deux périodes, les relevés doivent être complets. Au-delà de 60 jours, l’accès aux commandes nécessite une autorisation supplémentaire de Shopify."
        ]
      },
      {
        "id": "checklist",
        "title": "Comparer deux séries",
        "body": [
          "Créez une [série distincte par canal](guide:bulk). Laissez le même délai de retour et vérifiez les annulations, les tests et les doublons.",
          {
            "ol": [
              "Notez le nombre de codes créés puis le nombre de codes distribués.",
              "Sur dix codes créés et six envoyés, trois utilisations représentent 30 % de la série et 50 % des codes envoyés.",
              "Comparez des périodes de même durée. En divisant 240 € par six, vous obtenez 40 € par code envoyé."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Puis-je additionner les paiements par code ?",
        "a": "Une commande avec deux codes figure pour son montant intégral sous chacun. Le total général la compte une seule fois."
      },
      {
        "q": "Que mesure la remise sur la livraison ?",
        "a": "Elle mesure l’économie du client. Le montant facturé par votre transporteur peut être différent."
      },
      {
        "q": "Quel historique puis-je consulter ?",
        "a": "Free couvre jusqu’à 14 jours de commandes et sept jours d’utilisations. Pro affiche jusqu’à 90 jours d’utilisations depuis le premier relevé. L’historique des commandes dépend des autorisations Shopify."
      },
      {
        "q": "Une utilisation vaut-elle une vente supplémentaire ?",
        "a": "Certains clients auraient acheté sans remise. Comparez deux groupes tirés au sort, avec et sans offre, pour estimer les ventes supplémentaires."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Rapports de ventes",
        "href": "https://help.shopify.com/fr/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Exporter des réductions",
        "href": "https://help.shopify.com/fr/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Calculer le taux d’utilisation des codes à usage unique",
      "labels": [
        "Créés",
        "Distribués",
        "Utilisés"
      ],
      "results": [
        "Sur les codes créés",
        "Sur les codes distribués",
        "À distribuer"
      ],
      "reset": "Charger l’exemple",
      "error": "Saisissez des entiers positifs ou nuls. Les utilisations ne peuvent dépasser les distributions, ni les distributions les créations.",
      "download": "Télécharger l’exemple de rapport journalier (CSV)",
      "columns": [
        "Date",
        "Commandes",
        "Paiements après remboursement",
        "Remises sur les produits",
        "Remises sur la livraison",
        "Remboursements"
      ]
    }
  },
  "bulk": {
    "title": "Créer jusqu’à 1 000 codes de réduction Shopify en série",
    "metaTitle": "Créer 1 000 codes de réduction Shopify en série",
    "description": "Créez des codes Shopify à usage unique, vérifiez le fichier CSV et attribuez un code différent à chaque colis ou destinataire de votre newsletter.",
    "intro": "Vous préparez 1 000 colis. Chaque carte doit offrir 10 % sur la prochaine commande et la livraison standard avec un seul code. Définissez les conditions une fois, générez les codes en série et vérifiez le fichier avant de lancer l’impression.",
    "sections": [
      {
        "id": "choice",
        "title": "Un code utilisable 1 000 fois ou 1 000 codes uniques ?",
        "body": [
          "Si quelqu’un diffuse le code commun sur un forum, les lecteurs peuvent épuiser le quota. Avec un code à usage unique, une seule utilisation est en jeu.",
          {
            "table": {
              "head": [
                "Objectif",
                "Configuration",
                "Point à vérifier"
              ],
              "rows": [
                [
                  "Offre publique",
                  "Code commun",
                  "Plafond global"
                ],
                [
                  "Un bon par colis",
                  "Un code par carte",
                  "Chaque carte porte un code différent"
                ],
                [
                  "Un avantage par client",
                  "Limite par client",
                  "Tester deux codes avec le même compte"
                ]
              ]
            }
          },
          {
            "note": "Un code unique peut être transmis. Sans limite par client, une personne qui possède deux codes peut les utiliser sur deux commandes."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Préparer la série dans Shopify",
        "body": [
          {
            "ol": [
              "Créez des séries distinctes pour les colis et les e-mails afin de comparer les canaux.",
              "Dans DealDuo Pro, choisissez une remise seule ou avec livraison offerte. Ici, accordez 10 % sur la commande et offrez uniquement le tarif Standard. L’express reste payant.",
              "Vérifiez les dates et le fuseau horaire de la boutique. Réservez un code de test distinct aux mêmes conditions pour garder les 1 000 codes intacts.",
              "Indiquez la quantité et un préfixe comme COLIS. Une série Pro contient de 2 à 1 000 codes. Attendez la confirmation de Shopify.",
              "Exportez le CSV. Comptez les valeurs renseignées puis les valeurs distinctes, sans l’en-tête. Les deux résultats doivent être égaux à 1 000."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Combien de séries pour 1 500 cartes ?",
        "body": [
          "Utilisez les mêmes conditions et deux préfixes pour identifier les cartons. Recherchez les doublons en regroupant les deux fichiers.",
          {
            "table": {
              "head": [
                "Cartes",
                "Séries Pro",
                "Codes distincts"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1 000",
                  "1 × 1 000",
                  "1 000"
                ],
                [
                  "1 500",
                  "1 × 1 000 + 1 × 500",
                  "1 500"
                ]
              ]
            }
          },
          "L’[API Admin de Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) accepte jusqu’à 250 codes par appel pour cette opération. Une application peut effectuer plusieurs appels par série. Inutile de fractionner vous-même 1 000 cartes en quatre fichiers."
        ]
      },
      {
        "id": "editor",
        "title": "Contrôler le CSV avant impression",
        "body": [
          "Importez le fichier DealDuo en UTF-8 avec le point-virgule comme séparateur. Traitez les codes comme du texte pour conserver les zéros initiaux. Gardez l’original avec les statuts et les utilisations. Dans une copie, associez chaque code à une position.",
          {
            "table": {
              "head": [
                "Position",
                "Exemple de code"
              ],
              "rows": [
                [
                  "0001",
                  "COLIS-7QBK"
                ],
                [
                  "0002",
                  "COLIS-M9XR"
                ],
                [
                  "0003",
                  "COLIS-4NDT"
                ]
              ]
            }
          },
          "Comparez la première carte, une carte du milieu et la dernière aux lignes correspondantes. Si toutes affichent COLIS-7QBK, le publipostage répète la première ligne.",
          {
            "note": "Shopify permet d’[exporter les réductions au format CSV](https://help.shopify.com/fr/manual/discounts/export-discount-codes). Cette fonction ne permet pas de les importer. Une liste de caractères aléatoires ne crée aucun code valable au paiement."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Reprendre une création interrompue",
        "body": [
          "Si Shopify confirme 749 codes sur 1 000, vérifiez le traitement en cours avant de reprendre la série. Une fois le traitement terminé, il manque 251 codes. Contrôlez de nouveau la liste complète.",
          "Notez les cartes envoyées. Un code inutilisé peut déjà être en route. Pour une [newsletter](guide:newsletter), conservez les attributions afin de pouvoir [analyser les paiements par code](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "La création en série est-elle gratuite ?",
        "a": "Shopify permet de créer un code partagé. DealDuo Free accepte un code individuel actif. Les séries de 2 à 1 000 codes nécessitent Pro."
      },
      {
        "q": "Puis-je importer ma propre liste de codes ?",
        "a": "Utilisez un outil d’import compatible ou l’API Admin pour des valeurs prédéfinies. Cette méthode génère de nouveaux codes dans DealDuo."
      },
      {
        "q": "Faut-il un deuxième bon pour la livraison ?",
        "a": "Une offre combinée applique les deux avantages avec un seul code. Vérifiez le tarif de livraison sur un panier admissible."
      },
      {
        "q": "Que deviennent les codes distribués si je passe à Free ?",
        "a": "Les séries Pro sont suspendues à la fin de la période payée. Conservez Pro jusqu’à la date limite annoncée."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Limites d’utilisation",
        "href": "https://help.shopify.com/fr/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Exporter des réductions",
        "href": "https://help.shopify.com/fr/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Envoyer des codes Shopify uniques dans une newsletter",
    "metaTitle": "Codes Shopify uniques pour une newsletter",
    "description": "Préparez une campagne avec un code Shopify par destinataire, un modèle d’e-mail, trois paniers de test et un exemple de taux d’utilisation.",
    "intro": "Une cliente reçoit un bon lundi et un rappel jeudi. Retrouve-t-elle le même code dans les deux messages ? Conservez l’attribution dès le premier envoi pour éviter les doublons et mesurer les résultats.",
    "sections": [
      {
        "id": "case",
        "title": "Combien de nouveaux codes faut-il ?",
        "body": [
          "Le fichier compte 500 lignes, dont 20 doublons. Trente personnes ont déjà un code valide et inutilisé pour cette offre. Elles doivent le retrouver dans le rappel.",
          {
            "table": {
              "head": [
                "Étape",
                "Calcul",
                "Résultat"
              ],
              "rows": [
                [
                  "Retirer les doublons",
                  "500 − 20",
                  "480 contacts"
                ],
                [
                  "Conserver les attributions",
                  "480 − 30",
                  "450 nouveaux codes"
                ],
                [
                  "Séparer les groupes",
                  "450 + 30",
                  "480 destinataires"
                ]
              ]
            }
          },
          "Envoyez le premier message aux 450 nouveaux contacts et le rappel aux 30 autres. Vérifiez les désabonnements et les adresses bloquées avant chaque envoi."
        ]
      },
      {
        "id": "checklist",
        "title": "Associer chaque code Shopify à son destinataire",
        "body": [
          {
            "ol": [
              "Définissez l’offre. Ici, 10 % sur les sacs à dos dès 60 € d’achat de sacs à dos et livraison standard offerte en Allemagne. L’express reste payant.",
              "Créez une [série de 450 codes à usage unique](guide:bulk) dans DealDuo Pro. Choisissez un préfixe et vérifiez l’échéance dans le fuseau horaire de la boutique.",
              "Conservez ensemble l’identifiant du contact, la campagne et le code. Utilisez un champ ou une liste par campagne pour préserver les anciennes attributions.",
              "Envoyez des tests à deux contacts avec des codes réservés. Ils doivent recevoir des codes différents. Un second envoi au même contact doit reprendre son premier code.",
              "Suspendez les messages dont le champ est vide. Éliminez les doublons. Un code de secours public contournerait la limite d’utilisation."
            ]
          },
          "DealDuo crée les codes. Votre outil d’e-mailing les distribue. Pour [importer des coupons dans Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), copiez les codes disponibles dans un CSV avec une seule colonne nommée **Coupon**. Gardez le statut dans l’original. Vérifiez les 450 lignes acceptées. Choisissez une seule méthode de distribution, soit une réserve de codes, soit un champ fixe par contact."
        ]
      },
      {
        "id": "editor",
        "title": "Modèle d’e-mail avec remise et livraison offerte",
        "body": [
          "**Objet** · Votre prochain sac à dos arrive sans frais de livraison",
          "**Aperçu** · 10 % de réduction dès 60 € de sacs à dos et livraison standard offerte en Allemagne.",
          "**Message** · Une randonnée en vue ? Jusqu’au dimanche 14 mars 2027 à 23 h 59, heure de Berlin, profitez de 10 % de réduction sur les sacs à dos dès 60 € d’achat dans cette catégorie. Saisissez votre code à usage unique **[VOTRE CODE]** au paiement. Nous offrons la livraison standard en Allemagne. L’express reste payant.",
          "**Bouton** · Voir les sacs à dos",
          "Remplacez le texte entre crochets par le champ de votre outil. Lien et message doivent afficher le même code. Dirigez vers la collection. Un paramètre comme utm_campaign=sacs_mars identifie la campagne. N’y insérez pas le code individuel."
        ]
      },
      {
        "id": "tests",
        "title": "Trois paniers à tester avant l’envoi",
        "body": [
          "Le tarif standard en Allemagne coûte 4,90 €. Seuls les sacs à dos comptent pour le minimum avant remise.",
          {
            "table": {
              "head": [
                "Panier",
                "Livraison",
                "Résultat attendu"
              ],
              "rows": [
                [
                  "Sac à 59 € et gourde à 12 €",
                  "Standard",
                  "Aucune remise, livraison à 4,90 €"
                ],
                [
                  "Sac à 60 €",
                  "Standard",
                  "6 € de remise, livraison offerte"
                ],
                [
                  "Sac à 80 €",
                  "Express",
                  "8 € de remise, express au tarif normal"
                ]
              ]
            }
          },
          "Passez une commande test et réessayez le même code. Vérifiez aussi l’expiration avec une autre offre de courte durée."
        ]
      },
      {
        "id": "measure",
        "title": "Préparer le rappel et évaluer la campagne",
        "body": [
          "Actualisez les utilisations avant le rappel. Tenez compte des retards de synchronisation. Écartez les acheteurs et renvoyez le code initial aux autres destinataires avec la date limite.",
          "**Objet du rappel** · Votre bon pour un sac à dos expire dimanche",
          "Si les 450 premiers e-mails arrivent et que 45 codes sont utilisés, le taux est de **45 ÷ 450 = 10 %**. Les 30 anciens codes restent à part. Un rappel avec le même code ne change pas le nombre de codes distribués.",
          "Comparez les [paiements après remboursement et les remises sur la livraison](guide:report). Pour tester la livraison offerte, répartissez les contacts au hasard en deux groupes. Gardez les mêmes produits, remise, dates et heure d’envoi. Comparez les paiements par premier e-mail distribué et vos frais de transport réels."
        ]
      }
    ],
    "questions": [
      {
        "q": "Dois-je créer un e-mail par destinataire ?",
        "a": "Un modèle avec un champ dynamique suffit. Testez le message final avec deux contacts."
      },
      {
        "q": "Le bon peut-il être transféré ?",
        "a": "Oui. La première personne admissible peut l’utiliser. Restreignez les clients autorisés pour une offre exclusive."
      },
      {
        "q": "Que faire des codes des e-mails rejetés ?",
        "a": "Isolez-les et vérifiez la cause du rejet avant de les réattribuer, même si Shopify les indique comme inutilisés."
      },
      {
        "q": "Pourquoi les clics et les utilisations diffèrent-ils ?",
        "a": "On peut acheter après un clic sans utiliser le code ou le saisir sans cliquer. Mesurez les deux séparément."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Importer des coupons",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Codes de réduction",
        "href": "https://help.shopify.com/fr/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
