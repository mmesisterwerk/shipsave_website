export const appDescription = "DealDuo is een Shopify-app in ontwikkeling. Met één code kun je straks een percentage of vast bedrag korting op de bestelling combineren met gratis verzending voor geselecteerde verzendmethoden. De gratis rekentool werkt nu al zonder installatie.";
export const appTitle = "Shopify-app voor korting en gratis verzending met één code";
export const updates = [
  {
    "key": "code",
    "title": "Shopify-kortingen combineren of één appcode gebruiken?",
    "metaTitle": "Shopify-kortingen combineren of één code kiezen?",
    "intro": "In Shopify kun je compatibele bestel- en verzendkortingen combineren. Mogen klanten beide voordelen alleen met dezelfde code krijgen? Dan kan een appkorting beide soorten korting bundelen.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Een kortingsbon en een bestelwagen met vinkje staan voor twee voordelen."
    },
    "sources": [
      {
        "label": "Shopify-helpcentrum over kortingen combineren",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-combinations"
      },
      {
        "label": "Shopify-documentatie over appkortingen (Engels)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "Krijgt de klant wel korting maar geen gratis verzending? Kijk of het gekozen tarief beschikbaar is op het bezorgadres en onder de actie valt. Test daarna het minimumbedrag zonder andere codes.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Een vergrootglas naast een bestelwagen voor het controleren van de verzending."
    },
    "sources": [
      {
        "label": "Shopify-helpcentrum over gratis verzending",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify-helpcentrum over kortingen combineren",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-gratis-standaardverzending",
    "kicker": "Verzendregels",
    "title": "Alleen standaardverzending gratis maken in Shopify",
    "metaTitle": "Gratis verzending in Shopify zonder spoedverzending",
    "description": "Sluit dure verzendtarieven uit in Shopify en ontdek wanneer een maximumbedrag onvoldoende is om spoedverzending betaald te houden.",
    "teaser": "Wanneer volstaat een maximumbedrag en wanneer moet je de verzendmethode kiezen?",
    "intro": "Is spoedverzending altijd duurder dan standaardverzending? Sluit dan bij de verzendkorting in Shopify alle tarieven boven een bepaald bedrag uit. Overlappen de prijzen, dan heb je een regel per verzendmethode nodig.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Bepaal het maximumbedrag",
        "body": [
          "Vergelijk het hoogste standaardtarief met het laagste spoedtarief van alle deelnemende zones. Eén grens werkt alleen als het standaardtarief lager ligt.",
          "Bij € 4,90 voor standaard en € 12,90 voor spoed kun je in de korting voor gratis verzending tarieven boven € 5 uitsluiten."
        ]
      },
      {
        "title": "Wanneer werkt dat niet?",
        "body": [
          "In een tweede zone kost standaardverzending € 6 en een lokale spoedkoerier € 5. Met een grens van € 6 zijn beide gratis. De goedkoopste optie is hier zelfs de koerier.",
          "Beloof je alleen gratis standaardverzending, selecteer dan het tarief op naam. Die keuze is voorzien in DealDuo."
        ]
      },
      {
        "title": "Test je aanbod",
        "body": [
          "Gebruik in elke zone hetzelfde winkelmandje. Bij € 80 met 10% korting verwacht je € 72 met gratis standaardverzending en € 84,90 met spoedverzending van € 12,90.",
          "Probeer ook een adres waar alleen spoed mogelijk is. De bestelkorting moet blijven gelden en de klant moet het volledige spoedtarief betalen."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Standaardverzending met een vinkje en spoedverzending met een toeslag."
    },
    "sources": [
      {
        "label": "Shopify-helpcentrum over gratis verzending",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Shopify-documentatie over appkortingen (Engels)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "drempel-gratis-verzending-berekenen",
    "kicker": "Actiekosten",
    "title": "Vanaf welk bedrag is gratis verzending met korting rendabel?",
    "metaTitle": "Drempel voor gratis verzending berekenen met korting",
    "description": "Bereken het minimale bestelbedrag voor gratis verzending in Shopify met je marge en pakketkosten. Vergelijk 10% korting met € 8 korting.",
    "teaser": "Bereken hoeveel omzet je per bestelling nodig hebt na korting en verzendkosten.",
    "intro": "Deel de som van verzendkosten en gewenste dekkingsbijdrage door de brutomarge min het kortingspercentage. Reken exclusief btw, vóór korting en met een constante marge.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Gebruik je werkelijke kosten",
        "body": [
          "Koop je voor € 60 in en verkoop je voor € 100, dan is je brutomarge 40%. Na 10% korting blijft € 30 over vóór verzending. Gebruik je eigen verzendkosten, ook als je klant minder betaalt.",
          "Stel dat porto en verpakking € 5 kosten en je per bestelling € 13 wilt overhouden. Andere variabele kosten laten we hier buiten beschouwing."
        ]
      },
      {
        "title": "Vergelijk twee kortingen",
        "body": [
          "Bij 10% korting is de grens **(€ 5 + € 13) ÷ (0,40 − 0,10) = € 60**. Van € 60 blijft na € 36 inkoop, € 6 korting en € 5 verzending precies € 13 over.",
          "Een vaste korting tel je op bij de kosten. **(€ 5 + € 13 + € 8) ÷ 0,40 = € 65**. De klant moet dus € 5 meer bestellen."
        ]
      },
      {
        "title": "Controleer de uitkomst",
        "body": [
          "Reken ook met producten met een lagere marge en tel betaal- en retourkosten mee. Is de procentuele korting minstens zo hoog als je marge, dan dekt zelfs een hogere grens de verzending niet.",
          "Vertaal het nettobedrag naar de prijzen in je winkel. De rekentool van DealDuo toont klantbedragen en kent je inkoopkosten niet."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Een rekenmachine en een staafdiagram met een aangegeven grens."
    },
    "sources": [
      {
        "label": "Shopify over verzendkosten en marges (Engels)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Shopify-helpcentrum over gratis verzending",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-korting-eerste-bestelling",
    "kicker": "Nieuwe klanten",
    "title": "Shopify-korting alleen voor de eerste bestelling",
    "metaTitle": "Welkomstkorting in Shopify met een klantsegment",
    "description": "Beperk een kortingscode tot klanten zonder eerdere bestelling en controleer of alleen zij gratis verzending krijgen.",
    "teaser": "Waarom eenmalig gebruik per klant ook bestaande klanten kan toelaten.",
    "intro": "Maak in Shopify een klantsegment met `number_of_orders = 0` en beperk de korting tot dat segment. Een bestaande klant die de code nog nooit gebruikte, voldoet ook aan een limiet van één keer per klant.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Stel twee voorwaarden in",
        "body": [
          "Sla het segment op onder Klanten en selecteer het bij de doelgroep van de korting. Beperk het gebruik desgewenst ook tot één keer per klant.",
          "De bestelgeschiedenis bepaalt wie meedoet. De gebruikslimiet bepaalt hoe vaak iemand deze specifieke korting kan gebruiken."
        ]
      },
      {
        "title": "Wie krijgt gratis verzending?",
        "body": [
          "Een algemene automatische verzendkorting kan ook gelden voor vaste klanten. Controleer daarom de doelgroep van de verzendkorting en sta de combinatie bij beide kortingen toe.",
          "Eén code maakt het invoeren makkelijker. Controleer apart of je app het gewenste klantsegment ondersteunt."
        ]
      },
      {
        "title": "Doe drie tests",
        "body": [
          "Gebruik twee testprofielen met hetzelfde mandje en bezorgadres. Vul bij het afrekenen het bijbehorende e-mailadres of telefoonnummer in. Met de code krijgt alleen het profiel zonder bestellingen beide voordelen. De andere klant krijgt geen van beide.",
          "Test het nieuwe profiel ook zonder code. Is de verzending dan al gratis? Controleer of dat de bedoeling is voordat je de nieuwsbrief verstuurt."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Een klantprofiel met een vinkje naast een bon voor de eerste bestelling."
    },
    "sources": [
      {
        "label": "Shopify-helpcentrum over klantsegmenten en kortingslinks",
        "href": "https://help.shopify.com/nl/manual/discounts/managing-discounts"
      },
      {
        "label": "Shopify-helpcentrum over kortingen combineren",
        "href": "https://help.shopify.com/nl/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "shopify-kortingslink-maken",
    "kicker": "Nieuwsbrief",
    "title": "Een Shopify-kortingslink naar een collectie maken",
    "metaTitle": "Shopify-kortingscode automatisch toepassen via een link",
    "description": "Maak een deelbare kortingslink naar een Shopify-collectie. Test de link in je nieuwsbrief en ontdek wat er anders is bij appkortingen.",
    "teaser": "Stuur klanten met de kortingscode direct naar de juiste collectie.",
    "intro": "Kopieer de deelbare link van een actieve Shopify-kortingscode. Met `?redirect=/collections/sale` open je de collectie. De voorwaarden van de korting blijven gelden.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Stel je link samen",
        "body": [
          "Open de opgeslagen code onder Kortingen en kopieer de deelbare link. Vervang in dit voorbeeld de domeinnaam, de code en het collectiepad.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Wat geeft de link door?",
        "body": [
          "Een deelbare link bevat één korting. De doorverwijzing bepaalt de landingspagina. Ze beperkt de korting niet tot die producten en voegt geen verzendkorting toe.",
          "Voor codes van externe apps kun je deze link niet in het Shopify-beheercentrum maken. Volg de instructies van de app. DUO10 is hier een voorbeeld."
        ]
      },
      {
        "title": "Test de nieuwsbrief zelf",
        "body": [
          "Open een testmail op je telefoon en gebruik een nieuwe browsersessie. Tik op de knop, controleer de collectie en voeg een deelnemend artikel toe.",
          "Vul het bezorgadres in en controleer de bestelkorting en verzendkosten apart. Herhaal de test zonder link in een nieuwe sessie om automatische kortingen te herkennen."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Een link verbindt een e-mail met een kortingsbon."
    },
    "sources": [
      {
        "label": "Shopify-helpcentrum over klantsegmenten en kortingslinks",
        "href": "https://help.shopify.com/nl/manual/discounts/managing-discounts"
      }
    ]
  }
];
