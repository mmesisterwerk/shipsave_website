export default {
  "hub": "Hulpmiddelen",
  "tests": "Tests bij de kassa",
  "about": "Over DealDuo",
  "hubIntro": "Plan een Shopify-actie met negen gratis hulpmiddelen en vergelijkingen. Alle berekeningen gebeuren in je browser.",
  "testsIntro": "Vijf tests in een Shopify-ontwikkelwinkel laten zien wat de klant betaalt en wanneer de kassa een code weigert.",
  "aboutIntro": "boncici ecom ontwikkelt DealDuo in Duitsland. We willen dat winkeliers vóór het versturen van een campagne kunnen zien wat een kortingscode precies doet.",
  "owner": "Ontwikkeling en redactie",
  "method": "Zo testen we",
  "methodText": "We maken een actie met bekende prijzen in een Shopify-ontwikkelwinkel. We vergelijken bedragen met en zonder code, veranderen één voorwaarde en controleren artikelen en verzending apart. Met gesimuleerde bestellingen testen we het inwisselen. De tabellen tonen bedragen in euro’s zonder klantgegevens.",
  "testNote": "De resultaten gelden voor de geteste instellingen. Je verzendprofielen, klantgroepen en andere kortingen kunnen de uitkomst veranderen.",
  "readTest": "Bekijk de test",
  "details": "In detail",
  "use": "Uitproberen",
  "readAlso": "Lees ook",
  "findings": {
    "bulk": "Vier reeksen leverden 2.503 verschillende codes op. Na een onderbreking waren 251 van de laatste 252 bevestigd. Na hervatting bevatte het bestand precies 252 unieke codes. We controleerden tien CSV-exports.",
    "shipping": "Bij € 100 aan artikelen en € 10 korting kostte DHL Paket normaal € 6,49. De naam ‘DHL Paket’ werkte. Bij de langere titel met vervoerder bleven de kosten staan. Ook een bovengrens van één cent onder het tarief gaf geen korting.",
    "stack": "Twee combineerbare kortingen brachten het totaal op € 49,99. Na een profielwissel verviel precies € 5 segmentkorting. De andere korting bleef. Twee onverenigbare acties werden in een aparte test niet opgeteld.",
    "limits": "We simuleerden één bestelling per grote reeks. Shopify weigerde de gebruikte code en accepteerde een andere uit dezelfde reeks. De telling liep achter. Na het beëindigen van de reeksen werkten ook ongebruikte codes niet meer.",
    "products": "Bij 10% korting vanaf € 60 en gratis verzending vanaf € 80 telden alleen geldige artikelen. Het accessoire van € 24,90 hielp niet om de grens te halen. Met een tweede geldig exemplaar werd spoedbezorging gratis."
  },
  "copy": "Kopiëren",
  "copied": "Gekopieerd",
  "next": "Nieuwe code",
  "download": "CSV downloaden",
  "prefixHint": "1–10 letters (A–Z) of cijfers",
  "local": "De codes ontstaan in je browser. Activeer ze in Shopify voordat je ze uitdeelt. Bestaande codes worden niet gecontroleerd.",
  "blank": "Controleer de gemarkeerde waarden.",
  "postage": "Verzendkosten",
  "margin": "Marge vóór korting",
  "target": "Gewenst restbedrag",
  "impossible": "De marge moet hoger zijn dan de korting.",
  "accepted": "Geaccepteerd",
  "excluded": "Geweigerd",
  "required": "Vereist bestelbedrag",
  "eligible": "Geldige artikelen",
  "paid": "Overige artikelen",
  "need": "Wat wil je doen?",
  "simple": "Eén code voor alle klanten",
  "advanced": "Specifiek verzendtarief, maximale verzendkosten of bezorgland",
  "audience": "Bepaalde klanten, segmenten of markten",
  "threshold": "Aparte drempel voor gratis verzending",
  "currencies": "Eigen kortingsbedrag per valuta",
  "longer": "Meer dan 7 dagen codegebruik of 14 dagen bestellingen",
  "exportExisting": "Een bestaande reeks als CSV exporteren",
  "simultaneous": "Gelijktijdige acties",
  "listOnly": "Bestaande codes importeren",
  "basic": "Twee losse kortingen",
  "auto": "Automatisch combineren",
  "nativeTip": "In Shopify kun je bij beide kortingen toestemming geven om ze te combineren.",
  "autoTip": "Volgens de vermelding kun je product-, bestel- en verzendkortingen automatisch combineren.",
  "listTip": "De vermelding beschrijft het aanmaken van unieke codes en het importeren van bestaande lijsten.",
  "comboTip": "Eén code koppelt korting aan een verzendregel. DealDuo ondersteunt ook reeksen van maximaal 1.000 codes.",
  "pages": {
    "bulk": {
      "slug": "shopify-kortingscodes-in-bulk",
      "title": "Shopify-kortingscodes in bulk genereren",
      "intro": "Maak tot 1.000 verschillende codes met hetzelfde voorvoegsel. Download de lijst als CSV voor je actie.",
      "tip": "Wacht met drukken totdat de codes actief zijn. Met DealDuo Pro stel je de regels per reeks in en zie je welke codes gebruikt zijn."
    },
    "combo": {
      "slug": "korting-gratis-verzending",
      "title": "Bereken korting en gratis verzending in Shopify",
      "intro": "Vergelijk de totalen voor standaard- en spoedbezorging met één code. In dit voorbeeld is alleen standaardverzending gratis.",
      "tip": "De klant bespaart de productkorting en het standaardtarief. Bij spoedbezorging komt het volledige spoedtarief boven op de verlaagde productprijs."
    },
    "generator": {
      "slug": "kortingscode-generator",
      "title": "Gratis kortingscodegenerator voor Shopify",
      "intro": "Maak een losse code met je eigen voorvoegsel. Kopieer hem naar je Shopify-korting of maak een nieuwe versie.",
      "tip": "Het voorvoegsel maakt een actie herkenbaar. Stel in Shopify maximaal één gebruik in als de code maar één keer geldig mag zijn."
    },
    "csv": {
      "slug": "csv-export",
      "title": "Test een CSV-export van Shopify-kortingscodes",
      "intro": "Filter een voorbeeldreeks op gebruik en download de passende regels om de opmaak vóór de import te controleren.",
      "tip": "Open het bestand als UTF-8 met puntkomma’s als scheidingsteken. Een ongebruikte code kan al in iemands inbox staan."
    },
    "products": {
      "slug": "productkorting",
      "title": "Shopify-productkorting in een gemengde winkelwagen",
      "intro": "Geef alleen geselecteerde producten 10% korting. Vergelijk twee verzendregels met uitgesloten artikelen in de winkelwagen.",
      "tip": "Bij de strenge regel blokkeert een uitgesloten artikel de gratis verzending. Bij de bestedingsgrens tellen alleen geldige artikelen mee. Alleen die krijgen korting."
    },
    "compare": {
      "slug": "kortingsapps-vergelijken",
      "title": "Kortingsapps voor Shopify vergelijken",
      "intro": "Vergelijk Shopify, DealDuo, OneCode en Bulk Discount Code Bot voor vier veelvoorkomende taken.",
      "tip": "De gegevens over andere apps komen uit de gelinkte vermeldingen. We hebben die apps zelf niet getest. Controleer tarieven en voorwaarden bij de aanbieder."
    },
    "shipping": {
      "slug": "gratis-verzending-berekenen",
      "title": "Bereken de grens voor gratis verzending in Shopify",
      "intro": "Wat moet een klant besteden om na korting en verzending genoeg over te houden? Vul je eigen kosten in.",
      "tip": "Deel de som van verzendkosten en gewenst restbedrag door het margepercentage min het kortingspercentage. Reken exclusief btw en neem bijkomende kosten mee in je doelbedrag."
    },
    "plans": {
      "slug": "free-of-pro",
      "title": "DealDuo Free of Pro voor jouw winkel",
      "intro": "Kies je volgende actie en vergelijk de geplande tarieven in de factureringsvaluta van je winkel.",
      "tip": "Free volstaat voor opeenvolgende acties met de inbegrepen functies. Voor een aparte verzenddrempel of een specifieke doelgroep heb je ook bij één code Pro nodig. De factuurvaluta van Shopify bepaalt de prijs, ongeacht de valuta bij het afrekenen."
    },
    "newsletter": {
      "slug": "nieuwsbrief-kortingscodes",
      "title": "Plan Shopify-kortingscodes voor je nieuwsbrief",
      "intro": "Hoeveel nieuwe codes heb je nodig? Trek dubbele contacten en ontvangers met een bestaande code af van je lijst.",
      "tip": "Tel bestaande toewijzingen na het verwijderen van dubbele contacten. Stuur bij een herinnering dezelfde code als de eerste keer."
    }
  },
  "csvCode": "Code",
  "redemptions": "Aantal keren gebruikt",
  "csvUsed": "Gebruikt",
  "csvUnused": "Ongebruikt",
  "contactTitle": "Neem contact op met DealDuo",
  "hubTitle": "Hulpmiddelen voor Shopify-acties",
  "testsTitle": "Vijf tests bij de Shopify-checkout",
  "reportTitles": {
    "bulk": "2.503 kortingscodes en tien CSV-bestanden",
    "shipping": "DHL Paket en de prijsgrens van € 6,49",
    "stack": "Twee kortingen bij een andere klant",
    "limits": "Werkt dezelfde code een tweede keer?",
    "products": "Welke artikelen tellen mee voor gratis verzending?"
  },
  "batches": "Reeksen van maximaal 1.000 codes",
  "match": "Passende oplossing"
};
