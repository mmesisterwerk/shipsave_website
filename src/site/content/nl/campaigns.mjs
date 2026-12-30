export default {
  "report": {
    "slug": "shopify-kortingscodes-analyseren",
    "title": "Hoe analyseer je kortingscodes in Shopify?",
    "metaTitle": "Shopify-kortingscodes en terugbetalingen",
    "kicker": "Resultaten",
    "intro": "Drie klanten hebben een code gebruikt en samen € 270 betaald. Een week later betaal je € 30 terug. De betalingen na terugbetaling bedragen € 240. Wil je weten welk deel van je reeks al verbruikt is, kijk dan naar het aantal gebruikte codes.",
    "description": "Vergelijk het gebruik van kortingscodes met betalingen na terugbetaling. Houd korting op artikelen en verzending apart en voorkom dubbeltellingen.",
    "sections": [
      {
        "id": "native",
        "title": "Waar vind je de omzet per kortingscode in Shopify?",
        "body": [
          "Zoek in de rapporten van Shopify naar verkopen per kortingscode. Kies de datums van de actie en kijk of de rij de kortingsnaam of een afzonderlijke code toont. Het rapport bevat de artikelen waarop de korting van toepassing is. Koopt iemand naast een afgeprijsde rugzak ook een drinkfles voor de volle prijs, dan omvat de betaling beide artikelen, ook als het rapport alleen de rugzak toont.",
          {
            "note": "Een bestelling met meerdere kortingen kan op verschillende regels staan. Controleer de bestelnummers voordat je acties optelt."
          }
        ]
      },
      {
        "id": "case",
        "title": "Drie bestellingen en één gedeeltelijke terugbetaling",
        "body": [
          "Elke code geeft 10% korting op de artikelen en gratis standaardverzending ter waarde van € 4,90. De prijzen zijn inclusief belasting. Alleen bij de tweede bestelling betaal je een deel terug.",
          {
            "table": {
              "head": [
                "Code",
                "Artikelen",
                "Betaald",
                "Terugbetaald",
                "Resterend"
              ],
              "rows": [
                [
                  "01",
                  "€ 80",
                  "€ 72",
                  "€ 0",
                  "€ 72"
                ],
                [
                  "02",
                  "€ 100",
                  "€ 90",
                  "€ 30",
                  "€ 60"
                ],
                [
                  "03",
                  "€ 120",
                  "€ 108",
                  "€ 0",
                  "€ 108"
                ],
                [
                  "Totaal",
                  "€ 300",
                  "€ 270",
                  "€ 30",
                  "€ 240"
                ]
              ]
            }
          },
          "De oorspronkelijke kortingen van € 30 op artikelen en € 14,70 op verzending zijn al verwerkt in het betaalde bedrag. Na de terugbetaling is er gemiddeld € 80 per bestelling betaald. Je werkelijke verzendkosten staan op de factuur van je vervoerder."
        ]
      },
      {
        "id": "rates",
        "title": "Welk deel van de codes is gebruikt?",
        "body": [
          "Van de tien aangemaakte codes heb je er zes via een [nieuwsbrief](guide:newsletter) verstuurd. Drie gebruikte codes leveren twee percentages op.",
          {
            "table": {
              "head": [
                "Maatstaf",
                "Berekening",
                "Percentage"
              ],
              "rows": [
                [
                  "Verbruikt deel van de reeks",
                  "3 van 10 aangemaakt",
                  "30%"
                ],
                [
                  "Gebruikte verzonden codes",
                  "3 van 6 verzonden",
                  "50%"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "De cijfers in DealDuo lezen",
        "body": [
          "Kies de datums in de tijdzone van de winkel. Geannuleerde bestellingen tellen niet mee. De terugbetaling valt op de oorspronkelijke besteldatum. Herhaal de analyse nadat de retourtermijn is verstreken. De CSV groepeert bestellingen, betalingen na terugbetaling, de twee oorspronkelijke kortingen en terugbetalingen per dag.",
          "De eerste twee bestellingen vielen op dezelfde dag. De CSV vermeldt dus € 132 op de eerste dag en € 108 op de tweede. Bekijk de betalingen per code in de app. Bij twee codes staat het hele bedrag bij beide en telt het één keer mee in het totaal.",
          "De meting begint zodra je de statistieken voor het eerst opent. Een late melding kan bij de volgende dag terechtkomen. Een streepje duidt op een ontbrekende meting. De cijfers van vandaag zijn voorlopig.",
          "De ranglijst in Pro telt alle keren dat een code is gebruikt. Een vergelijking vereist twee volledig gemeten perioden. Voor bestellingen ouder dan 60 dagen is extra toestemming van Shopify nodig."
        ]
      },
      {
        "id": "checklist",
        "title": "Twee reeksen vergelijken",
        "body": [
          "Maak een [aparte reeks per kanaal](guide:bulk). Geef beide acties evenveel tijd voor retouren en controleer annuleringen, testbestellingen en dubbele bestelnummers.",
          {
            "ol": [
              "Noteer hoeveel codes je hebt aangemaakt en hoeveel je hebt verstuurd.",
              "Van tien aangemaakte en zes verstuurde codes zijn er drie gebruikt. Dat is 30% van de reeks en 50% van de verzonden codes.",
              "Vergelijk even lange perioden. Deel € 240 door zes om uit te komen op € 40 per verzonden code."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Kan ik de bedragen per code optellen?",
        "a": "Bij twee codes op één bestelling staat het hele bedrag bij beide codes. Het totaal telt de bestelling maar één keer."
      },
      {
        "q": "Wat zegt de verzendkorting over mijn kosten?",
        "a": "Je ziet hoeveel de klant bespaart. De vervoerder kan een ander bedrag rekenen."
      },
      {
        "q": "Hoe ver kan ik terugkijken?",
        "a": "Free toont maximaal 14 dagen aan bestellingen en zeven dagen aan codegebruik. Pro toont tot 90 dagen aan codegebruik vanaf de eerste meting. De bestelgeschiedenis hangt af van je Shopify-machtigingen."
      },
      {
        "q": "Levert elke gebruikte code een extra verkoop op?",
        "a": "Sommige klanten zouden ook zonder korting kopen. Vergelijk twee willekeurig samengestelde groepen met en zonder aanbieding."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Verkooprapporten",
        "href": "https://help.shopify.com/nl/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Kortingen exporteren",
        "href": "https://help.shopify.com/nl/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Bereken het gebruik van eenmalige codes",
      "labels": [
        "Aangemaakt",
        "Uitgegeven",
        "Gebruikt"
      ],
      "results": [
        "Van alle aangemaakte codes",
        "Van alle uitgegeven codes",
        "Nog niet uitgegeven"
      ],
      "reset": "Voorbeeld laden",
      "error": "Gebruik hele getallen vanaf nul. Je kunt niet meer codes gebruiken dan uitgeven en niet meer uitgeven dan aanmaken.",
      "download": "Voorbeeld van het dagrapport downloaden (CSV)",
      "columns": [
        "Datum",
        "Bestellingen",
        "Betalingen na terugbetaling",
        "Artikelkortingen",
        "Verzendkortingen",
        "Terugbetalingen"
      ]
    }
  },
  "bulk": {
    "title": "Tot 1.000 unieke Shopify-kortingscodes in bulk aanmaken",
    "metaTitle": "Shopify-kortingscodes in bulk aanmaken",
    "description": "Maak een reeks eenmalige kortingscodes in Shopify, controleer de CSV en koppel elke code aan één pakket of nieuwsbriefabonnee.",
    "intro": "Je verzendt 1.000 pakketten. Elk kaartje geeft met één code 10% korting op de volgende bestelling én gratis standaardverzending. Stel de voorwaarden één keer in, maak de codes in bulk aan en controleer het bestand voor het drukken.",
    "sections": [
      {
        "id": "choice",
        "title": "Eén code voor 1.000 aankopen of 1.000 unieke codes?",
        "body": [
          "Als iemand de gedeelde code online zet, kunnen anderen het hele tegoed opmaken. Bij een eenmalige code staat maar één korting op het spel.",
          {
            "table": {
              "head": [
                "Doel",
                "Instelling",
                "Controle"
              ],
              "rows": [
                [
                  "Openbare actie",
                  "Eén gedeelde code",
                  "Totaal aantal keren te gebruiken"
                ],
                [
                  "Eén bon per pakket",
                  "Unieke code per kaartje",
                  "Elke drukpositie is anders"
                ],
                [
                  "Eén voordeel per klant",
                  "Extra limiet per klant",
                  "Twee codes met hetzelfde account"
                ]
              ]
            }
          },
          {
            "note": "Een unieke code is overdraagbaar. Zonder klantlimiet kan iemand met twee codes ze bij twee verschillende bestellingen gebruiken."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Zo maak je de reeks aan in Shopify",
        "body": [
          {
            "ol": [
              "Gebruik aparte reeksen voor pakketten en e-mail om de resultaten per kanaal te vergelijken.",
              "Kies in DealDuo Pro voor artikelkorting of combineer die met gratis verzending. Geef hier 10% korting op de bestelling en maak alleen het tarief Standaard gratis. De klant betaalt voor spoedbezorging.",
              "Controleer de looptijd en tijdzone van de winkel. Gebruik een aparte testcode met dezelfde voorwaarden zodat alle 1.000 codes beschikbaar blijven.",
              "Vul het aantal en een voorvoegsel zoals PAKKET in. Met Pro maak je per reeks 2 tot 1.000 codes. Wacht tot Shopify het aantal bevestigt.",
              "Exporteer de CSV. Tel de ingevulde codes en de unieke waarden zonder de kopregel. Beide aantallen moeten 1.000 zijn."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Hoeveel reeksen heb je nodig voor 1.500 kaartjes?",
        "body": [
          "Gebruik dezelfde voorwaarden met twee voorvoegsels zodat je de dozen uit elkaar kunt houden. Controleer beide bestanden samen op dubbele codes.",
          {
            "table": {
              "head": [
                "Kaartjes",
                "Pro-reeksen",
                "Unieke codes"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1.000",
                  "1 × 1.000",
                  "1.000"
                ],
                [
                  "1.500",
                  "1 × 1.000 + 1 × 500",
                  "1.500"
                ]
              ]
            }
          },
          "De [Admin API van Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) accepteert bij deze bewerking maximaal 250 codes per verzoek. Een app kan voor één reeks meerdere verzoeken doen. Je hoeft 1.000 kaartjes dus niet zelf over vier bestanden te verdelen."
        ]
      },
      {
        "id": "editor",
        "title": "Controleer de CSV voor het drukken",
        "body": [
          "Importeer het DealDuo-bestand als UTF-8 met een puntkomma als scheidingsteken. Lees codes in als tekst om voorloopnullen te behouden. Bewaar het origineel met status en gebruik. Koppel in een werkkopie de codes aan drukposities.",
          {
            "table": {
              "head": [
                "Positie",
                "Voorbeeldcode"
              ],
              "rows": [
                [
                  "0001",
                  "PAKKET-7QBK"
                ],
                [
                  "0002",
                  "PAKKET-M9XR"
                ],
                [
                  "0003",
                  "PAKKET-4NDT"
                ]
              ]
            }
          },
          "Vergelijk het eerste, een middelste en het laatste kaartje met de bijbehorende rijen. Staat er overal PAKKET-7QBK, dan is steeds de eerste rij gebruikt.",
          {
            "note": "Shopify kan [kortingen naar CSV exporteren](https://help.shopify.com/nl/manual/discounts/export-discount-codes). Met die functie kun je geen codes importeren. Een lijst willekeurige tekens levert op zichzelf geen geldige korting op bij het afrekenen."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Een onderbroken reeks hervatten",
        "body": [
          "Bevestigt Shopify 749 van de 1.000 codes? Kijk of de verwerking nog loopt voordat je de oorspronkelijke reeks hervat. Als de verwerking klaar is, ontbreken er nog 251. Controleer daarna opnieuw de hele lijst.",
          "Houd bij welke kaartjes zijn verstuurd. Een ongebruikte code kan al onderweg zijn. Volg voor e-mail de [handleiding voor nieuwsbrieven](guide:newsletter). Na de actie kun je de [betalingen per code analyseren](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Kan ik deze codes gratis aanmaken?",
        "a": "In Shopify kun je een gedeelde code maken. DealDuo Free ondersteunt één actieve losse code. Voor reeksen van 2 tot 1.000 codes heb je Pro nodig."
      },
      {
        "q": "Kan ik mijn eigen lijst met codes aanleveren?",
        "a": "Gebruik voor vooraf bepaalde codes een geschikt importhulpmiddel of de Admin API. Hier maak je nieuwe codes in DealDuo."
      },
      {
        "q": "Heb ik een tweede bon nodig voor gratis verzending?",
        "a": "Bij een gecombineerde actie geeft één code beide voordelen. Controleer het verzendtarief met een winkelwagen die aan de voorwaarden voldoet."
      },
      {
        "q": "Wat gebeurt er met uitgedeelde codes als ik naar Free overstap?",
        "a": "Pro-reeksen worden gepauzeerd zodra de betaalde periode eindigt. Houd Pro actief tot de beloofde einddatum."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Gebruikslimieten",
        "href": "https://help.shopify.com/nl/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Kortingen exporteren",
        "href": "https://help.shopify.com/nl/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Unieke Shopify-kortingscodes in je nieuwsbrief versturen",
    "metaTitle": "Shopify-kortingscodes voor je nieuwsbrief",
    "description": "Plan een nieuwsbrief met een Shopify-code per abonnee. Met voorbeeldmail, drie tests bij het afrekenen en een rekenvoorbeeld voor het gebruik.",
    "intro": "Een klant krijgt maandag een kortingsbon en donderdag een herinnering. Staat in beide mails dezelfde code? Bewaar de koppeling al vóór de eerste verzending om dubbele bonnen te voorkomen en de actie goed te meten.",
    "sections": [
      {
        "id": "case",
        "title": "Hoeveel nieuwe codes heb je nodig?",
        "body": [
          "Je lijst telt 500 rijen, waarvan er 20 dubbel zijn. Dertig mensen hebben al een geldige, ongebruikte code voor deze actie. In de herinnering moeten ze diezelfde code zien.",
          {
            "table": {
              "head": [
                "Stap",
                "Berekening",
                "Resultaat"
              ],
              "rows": [
                [
                  "Dubbele adressen verwijderen",
                  "500 − 20",
                  "480 contacten"
                ],
                [
                  "Bestaande koppelingen bewaren",
                  "480 − 30",
                  "450 nieuwe codes"
                ],
                [
                  "Groepen splitsen",
                  "450 + 30",
                  "480 ontvangers"
                ]
              ]
            }
          },
          "Stuur de eerste mail naar de 450 nieuwe contacten. De andere 30 krijgen de herinnering. Controleer voor elke verzending afmeldingen en geblokkeerde adressen."
        ]
      },
      {
        "id": "checklist",
        "title": "Koppel de Shopify-code aan de juiste ontvanger",
        "body": [
          {
            "ol": [
              "Bepaal de aanbieding. Hier geven we 10% korting bij aankoop van minimaal € 60 aan rugzakken en gratis standaardverzending in Duitsland. Spoedbezorging kost extra.",
              "Maak in DealDuo Pro een [reeks van 450 eenmalige codes](guide:bulk). Kies een voorvoegsel voor de campagne en stel het einde in volgens de tijdzone van de winkel.",
              "Bewaar contact-ID, campagne en code bij elkaar. Gebruik per actie een apart veld of een aparte lijst om oude koppelingen te behouden.",
              "Stuur proefmails naar twee contacten met aparte testcodes. Ze moeten verschillende codes krijgen. Een tweede mail naar dezelfde persoon moet de eerste code herhalen.",
              "Houd mails met een leeg codeveld tegen en controleer op dubbele waarden. Een openbare vervangende code zou de gebruikslimiet omzeilen."
            ]
          },
          "DealDuo genereert de codes. Je e-mailprogramma verdeelt ze. Om [coupons te uploaden in Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727) kopieer je de vrije codes naar een CSV met één kolom genaamd **Coupon**. Laat status en gebruik in het origineel staan. Kijk of alle 450 rijen zijn aanvaard. Kies één verdeelmethode, een voorraad coupons of een vast veld per contact."
        ]
      },
      {
        "id": "editor",
        "title": "Voorbeeldmail voor korting en gratis verzending",
        "body": [
          "**Onderwerp** · Je volgende rugzak wordt gratis verzonden",
          "**Voorbeeldtekst** · Bespaar 10% vanaf € 60 aan rugzakken en krijg gratis standaardverzending in Duitsland.",
          "**Bericht** · Al plannen voor de volgende wandeltocht? Tot zondag 14 maart 2027 om 23.59 uur Berlijnse tijd krijg je 10% korting op rugzakken als je er voor minstens € 60 koopt. Vul bij het afrekenen je eenmalige code **[JOUW CODE]** in. We betalen de standaardverzending binnen Duitsland. Spoedbezorging kost extra.",
          "**Knop** · Bekijk de rugzakken",
          "Vervang de tijdelijke tekst door het couponveld en link naar de collectie. Gebruik in een kortingslink dezelfde code als in de tekst. Met utm_campaign=rugzakken_maart herken je het verkeer. Zet de persoonlijke code niet in die parameter."
        ]
      },
      {
        "id": "tests",
        "title": "Drie winkelwagens om vooraf te testen",
        "body": [
          "De standaardverzending in Duitsland kost hier € 4,90. Voor de drempel telt alleen de waarde van de rugzakken vóór korting.",
          {
            "table": {
              "head": [
                "Winkelwagen",
                "Verzending",
                "Verwacht resultaat"
              ],
              "rows": [
                [
                  "Rugzak van € 59 en fles van € 12",
                  "Standaard",
                  "Geen korting, € 4,90 verzending"
                ],
                [
                  "Rugzak van € 60",
                  "Standaard",
                  "€ 6 korting, gratis verzending"
                ],
                [
                  "Rugzak van € 80",
                  "Spoed",
                  "€ 8 korting, gewoon spoedtarief"
                ]
              ]
            }
          },
          "Rond een testbestelling af met een aparte code. Probeer die opnieuw te gebruiken. Controleer de vervaldatum met een tweede kortlopende testactie."
        ]
      },
      {
        "id": "measure",
        "title": "De herinnering versturen en de actie meten",
        "body": [
          "Werk het gebruik bij vlak voor de herinnering. Houd rekening met vertragingen in de rapportage. Sla kopers over en stuur de anderen hun oorspronkelijke code met de einddatum.",
          "**Onderwerp herinnering** · Je rugzakbon is nog geldig tot zondag",
          "Zijn alle 450 eerste mails bezorgd en 45 codes gebruikt, dan is het gebruik **45 ÷ 450 = 10%**. Houd de 30 oude codes apart. Een herinnering met dezelfde code verhoogt het aantal uitgegeven codes niet.",
          "Vergelijk [betalingen na terugbetaling en verzendkortingen](guide:report). Om gratis verzending te testen verdeel je de ontvangers willekeurig over twee groepen. Houd producten, korting, looptijd en tijdstip gelijk. Vergelijk betalingen per bezorgde eerste mail en controleer je werkelijke verzendkosten."
        ]
      }
    ],
    "questions": [
      {
        "q": "Heeft elke ontvanger een eigen nieuwsbrief nodig?",
        "a": "Eén sjabloon met een dynamisch veld volstaat. Test het definitieve bericht met twee contacten."
      },
      {
        "q": "Kan de bon worden doorgestuurd?",
        "a": "Ja. De eerste persoon die aan de voorwaarden voldoet, kan de code gebruiken. Beperk bij exclusieve aanbiedingen de toegestane klanten."
      },
      {
        "q": "Wat doe ik met codes uit onbezorgbare mails?",
        "a": "Zet ze apart en controleer de oorzaak voordat je ze opnieuw toewijst, ook als Shopify ze als ongebruikt toont."
      },
      {
        "q": "Waarom verschillen klikken en gebruikte codes?",
        "a": "Iemand kan na een klik zonder code kopen of de code intypen zonder te klikken. Meet beide apart."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Coupons uploaden",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Kortingscodes",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
