export default {
  "code": {
    "title": "Que se passe-t-il si le client oublie son code ?",
    "text": "Si vous offrez la livraison à tous dès 60 €, une réduction automatique sur la livraison peut accompagner le code de la newsletter. Si ce privilège est réservé aux abonnés, cette même règle profiterait aussi aux autres visiteurs. Relevez les deux tarifs avant de saisir le code. Dans notre boutique de test, pour 60 € de produits, le code accordait 10 % et offrait un seul mode de livraison. Les 6 € de remise restaient acquis en express.",
    "q": "Pourquoi faut-il payer tout le tarif express ?",
    "answer": "Le client renonce au service standard offert. Il paie le prix normal du service express, sauf offre complémentaire. Précisez le service inclus dès l’annonce.",
    "focus": {
      "title": "Quand 10 € valent-ils plus que 10 % ?",
      "body": [
        "Comparez deux offres avec la même livraison offerte. La première retire 10 € par commande, la seconde 10 % du montant des articles. Pour 60 € d’achats, le client paie 50 € avec le montant fixe ou 54 € avec le pourcentage. Le montant fixe lui fait donc gagner 4 € de plus.",
        "À 100 €, les deux remises sont équivalentes. À 150 €, la remise de 10 % atteint déjà 15 €. Pour trouver le point d’équilibre, divisez le montant fixe par le taux exprimé en décimal. Ici, 10 divisé par 0,10 donne 100. Les frais de port offerts sont identiques dans les deux cas.",
        "Pour des produits chers, une remise fixe par commande facilite la prévision du coût. Testez deux exemplaires pour vérifier que les 10 € ne sont déduits qu’une fois. Intégrez aussi les frais de port à votre [calcul du minimum d’achat](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Retrouver le nom exact du service de livraison",
    "text": "Lors du premier essai, aucun tarif DHL ne s’affichait. Nous avons refait le test avec du stock sur un lieu d’expédition disposant d’une adresse complète. Le transporteur proposait alors 6,49 € pour un article à 100 €. Avec 10 € de remise et les frais de port, le total était de 96,49 €. Entre deux essais, nous avons retiré le code pour retrouver le montant initial de 106,49 €.",
    "q": "Faut-il ajouter le nom du transporteur au service ?",
    "answer": "Commencez par le nom du service indiqué dans les paramètres d’expédition. Dans notre essai, « DHL Paket » fonctionnait, tandis que le titre « DHL Germany DHL Paket » laissait les frais à la charge du client."
  },
  "express": {
    "title": "Comparer quatre règles sur le même panier",
    "text": "Après 10 % de réduction sur 80 €, il reste 72 € de produits. Dans la première zone, le standard coûte 4,90 € et l’express 12,90 €. Dans la seconde, le standard coûte 6 € et un coursier express local 5 €. Comparez le service offert dans chaque cas. Un plafond sert à maîtriser un budget. Un tarif précis permet de tenir une promesse sur le délai de livraison.",
    "q": "Et si deux tarifs sont les moins chers à égalité ?",
    "answer": "Les deux remplissent la condition de prix. Pour offrir un seul service, sélectionnez-le par son nom. Vérifiez ce choix après un changement de tarif ou de libellé."
  },
  "margin": {
    "title": "Recalculer le seuil pour un colis plus lourd",
    "text": "Refaites le calcul pour la taille de colis supérieure. Avec 40 % de marge, 10 % de réduction et un objectif de 13 € après frais, chaque euro de commande supplémentaire apporte 30 centimes pour couvrir le port. Une hausse de 3 € du coût du colis déplace le seuil de 10 €. Arrondissez le résultat final au montant supérieur.",
    "q": "Puis-je reprendre les frais affichés au paiement ?",
    "answer": "Seulement s’ils correspondent à vos dépenses. Le client économise le tarif affiché. Votre boutique paie le transporteur, l’emballage et les autres frais liés à la commande."
  },
  "welcome": {
    "title": "Simuler le passage de nouveau client à client fidèle",
    "text": "Préparez un profil sans commande et un autre ayant déjà acheté. Regardez quel profil la boutique reconnaît au paiement. Passez ensuite de l’un à l’autre sans changer le panier. La disparition de la remise vous aide à vérifier le critère choisi. Le tableau indique les résultats attendus pour 80 € de produits, 10 % de remise et 4,90 € de livraison standard.",
    "q": "Un nouvel abonné est-il forcément un nouveau client ?",
    "answer": "Un client fidèle peut s’inscrire pour la première fois. Décidez si vous récompensez une inscription ou un premier achat, puis vérifiez les membres du segment dans Shopify."
  },
  "link": {
    "title": "Contrôler le lien en trois temps",
    "text": "Vérifiez d’abord que le clic ouvre la bonne page. Assurez-vous ensuite que la variante choisie est éligible. Comparez enfin le total au paiement avec une saisie manuelle du code dans une nouvelle session. Si seule la saisie manuelle fonctionne, contrôlez l’adresse obtenue après les redirections de votre outil d’envoi, en particulier la partie après le point d’interrogation.",
    "q": "Puis-je publier un vrai code à usage unique dans un exemple ?",
    "answer": "Tout lecteur peut copier ou transmettre le lien. Dans un envoi personnalisé, chaque lien doit reprendre le code attribué au contact. Utilisez un code fictif pour les captures publiques."
  },
  "bulk": {
    "title": "Que faire si la génération s’interrompt à 251 codes ?",
    "text": "Nous avons testé quatre lots, deux de 1 000 codes et deux autres de 251 et 252. Nous avons quitté l’application pendant la création du dernier. À la réouverture, Shopify avait confirmé 251 codes sur 252. La copie et l’export restaient bloqués. Après le délai d’attente, nous avons repris le même lot. Le fichier final contenait 252 codes distincts. Le tableau tient compte d’une commande simulée dans chacun des deux grands lots.",
    "q": "Pourquoi une seule ligne pour 1 000 codes ?",
    "answer": "Les dates, la clientèle et la remise sont communes au lot. Ouvrez la ligne pour voir les codes. Pour des montants ou des échéances différents, créez deux offres.",
    "focus": {
      "title": "Combien de codes pouvez-vous encore distribuer ?",
      "body": [
        "Sur 1 000 codes uniques, vous en glissez 600 dans des colis et en envoyez 150 autres par courriel. Le tableau indique 120 utilisations et 880 codes inutilisés. Combien de cartes pouvez-vous imprimer pour votre prochain salon ?",
        "**250 au maximum.** Vous avez déjà attribué 750 codes. Parmi les 880 codes inutilisés, 630 sont entre les mains de destinataires qui n’en ont pas encore profité. Imprimer les 880 créerait des doublons. Seule la première personne à utiliser chaque code obtiendrait la remise.",
        "Comparez l’[export CSV complet](guide:csv) aux deux listes de distribution à partir du code entier. Mettez de côté les envois incertains. Réservez les cartes du salon dès la remise du fichier à l’imprimeur. Si quelqu’un utilise ensuite un code reçu par courriel, le nombre d’utilisations change, mais le stock disponible pour le salon reste identique."
      ]
    }
  },
  "csv": {
    "title": "Contrôler le contenu du fichier exporté",
    "text": "Pour chaque grand lot, nous avons téléchargé un fichier avant utilisation, puis le lot complet et deux exports filtrés après utilisation. Les deux petits lots ont ajouté un export complet chacun. Les dix fichiers de l’application étaient en UTF-8 avec un point-virgule comme séparateur. Les colonnes indiquent le code, son état et ses utilisations. La démo du site utilise des données fictives. Pour un envoi réel, prenez le fichier de l’application.",
    "q": "Pourquoi toutes les valeurs sont-elles dans la même colonne ?",
    "answer": "Utilisez la fonction d’import de texte délimité. Sélectionnez UTF-8 et le séparateur de la première ligne. Importez les codes au format texte et vérifiez une ligne avant d’enregistrer."
  },
  "products": {
    "title": "Quel montant déclenche la livraison offerte ?",
    "text": "L’article retenu coûtait 60 € et l’accessoire exclu 24,90 €. Malgré un total de 84,90 €, il manquait encore 20 € pour atteindre le seuil de livraison de 80 €. Une seconde unité éligible a débloqué la livraison. Le code accordait aussi 10 % dès 60 € de produits éligibles. Voici les montants observés avec une livraison express à 9,99 € au tarif normal.",
    "q": "Que change la règle la plus stricte ?",
    "answer": "Un seul article hors sélection empêche la gratuité du port, même si les autres articles atteignent le seuil. Pendant notre test, la remise sur les articles éligibles a été maintenue."
  },
  "newsletter": {
    "title": "Quels abonnés ont besoin d’un nouveau code ?",
    "text": "Sur 500 inscriptions, vous repérez 20 doublons. Il reste 480 contacts, dont 30 possèdent déjà un code valide pour cette campagne. Vous avez donc 450 nouveaux codes à attribuer. Conservez l’identifiant interne, le code et la date d’envoi dans votre outil de messagerie. Le fichier de l’application ne contient pas les destinataires. Faites un essai avec deux contacts avant l’envoi général.",
    "q": "Et si le champ du code est vide ?",
    "answer": "Suspendez cet envoi et vérifiez l’attribution. Un code de secours commun dans le modèle pourrait être partagé et contourner la distribution individuelle."
  },
  "customers": {
    "title": "Vérifier la sélection avec deux profils",
    "text": "Nous avons utilisé deux profils fictifs, un panier de 60 € et 4,99 € de livraison. Le client sélectionné bénéficiait de 7 € de réduction. Nous avons choisi le profil B, puis un segment contenant uniquement A, avant de revenir à B. Les prix affichés ont suivi la sélection à chaque changement. Aucune commande n’a dû être finalisée.",
    "q": "Que se passe-t-il si je retire ensuite l’accès aux clients ?",
    "answer": "Pendant notre test, la restriction enregistrée est restée en vigueur au paiement. L’éditeur demandait l’autorisation pour rouvrir cette offre. L’offre destinée à tous restait accessible."
  },
  "limits": {
    "title": "Une utilisation par code ou par personne ?",
    "text": "Deux clients disposent du même code public. Avec une limite globale de un, la première commande épuise l’offre. Avec une limite par client, les deux peuvent commander. Dans un lot, chacun reçoit un code distinct. Une personne qui possède deux codes valides peut les utiliser sur deux commandes successives. Avant impression, décidez si vous souhaitez limiter les cartes, les commandes ou les clients.",
    "q": "Pourquoi le code est-il refusé alors que le compteur affiche zéro ?",
    "answer": "Notre commande simulée a empêché la réutilisation avant la mise à jour du compteur. Un autre code du lot fonctionnait encore. Une actualisation ultérieure a permis de rapprocher le décompte et le fichier."
  },
  "creator": {
    "title": "Comparer les utilisations au nombre de codes distribués",
    "text": "Un partenaire distribue 200 codes individuels et un autre 80. Le premier obtient 30 utilisations et le second 20. Le premier arrive en tête en volume, mais le second atteint 25 % des codes distribués contre 15 %. Ce calcul demande de connaître le nombre de codes réellement transmis. Pour un code public diffusé sur un réseau social, cette donnée manque souvent.",
    "q": "Puis-je calculer une commission avec ce seul chiffre ?",
    "answer": "Vérifiez d’abord les conditions de la collaboration. Une utilisation ne vous dit pas si la commande a été annulée ou retournée. Rapprochez les commandes avant de valider la commission."
  },
  "schedule": {
    "title": "Enchaîner deux promotions à la minute près",
    "text": "Utilisez l’heure locale de la boutique. Définissez la fin de la première offre avant de choisir le début de la suivante. L’heure de fin est le premier instant où l’ancien code ne doit plus fonctionner. Le tableau prend un relais le samedi à 10 h entre deux offres à code unique. Une offre sans échéance peut chevaucher une campagne prévue plusieurs semaines plus tard.",
    "q": "Que vérifier lors du changement d’heure ?",
    "answer": "Une même heure locale peut se présenter deux fois en automne. Vérifiez le décalage UTC. Au printemps, une heure peut disparaître. Choisissez si possible une heure sans ambiguïté."
  },
  "debug": {
    "title": "Ce que révèle le montant à payer",
    "text": "Préparez un panier témoin de 80 € de produits éligibles avec 4,90 € de livraison standard. Retirez les autres offres. Le code doit donner 10 % et offrir la livraison standard. Le total permet maintenant de repérer l’avantage manquant. Ces montants correspondent à cette configuration précise. Refaites le calcul si les taxes, les autres remises ou le service de livraison changent.",
    "q": "Quand faut-il créer un code de remplacement ?",
    "answer": "Vérifiez d’abord si le code initial a été enregistré, utilisé ou programmé pour plus tard. Changer son nom ne résoudra pas une erreur de segment ou un seuil inaccessible.",
    "focus": {
      "title": "Que révèle le total à payer ?",
      "body": [
        "Avec 80 € d’articles et 4,90 € de port, un total de 84,90 € indique qu’aucun avantage ne s’applique. À **76,90 €**, la remise de 8 € a déjà été déduite. Vérifiez le mode de livraison, la destination et le minimum requis pour les frais de port offerts.",
        "À **80 €**, seuls les frais de port ont disparu dans cet exemple. Retirez le code. S’ils restent à zéro, la boutique propose peut-être déjà la livraison gratuite. Essayez un tarif payant. Même à 72 €, vérifiez que les deux avantages disparaissent sans le code.",
        "Pour demander de l’aide, relevez l’heure et le fuseau, les montants éligibles et exclus, le pays de livraison, le nom exact du service et les totaux avant et après. Masquez les données personnelles et les codes encore valables. Joignez le résultat des [essais séparés et cumulés](guide:stack) si plusieurs remises interviennent."
      ]
    }
  },
  "stack": {
    "title": "Distinguer un conflit de réductions d’une condition client",
    "text": "Dans une boutique de test, deux remises compatibles sur la commande s’appliquaient ensemble. L’une était réservée à un segment. Le profil éligible voyait un total de 49,99 €. En passant au profil exclu, Shopify retirait exactement 5 € de remise. L’offre publique restait active. Gardez donc le même panier et changez uniquement de profil avant de modifier les règles de cumul.",
    "q": "Puis-je appliquer une deuxième réduction sur la livraison ?",
    "answer": "Une seule réduction sur la livraison peut s’appliquer à une commande. Pour ajouter une remise sur les produits, vérifiez que les deux offres autorisent toutes les catégories concernées."
  }
};
export const hints = {
  "ifRejected": "Si Shopify refuse certains codes",
  "switchPlan": "Lors du passage à Free",
  "ending": "Pour mettre fin à l’offre",
  "clock": "Lors du changement d’heure, une heure peut disparaître ou se répéter. Vérifiez le décalage par rapport à UTC."
};
