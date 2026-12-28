export const appDescription = "DealDuo è un’app per Shopify in fase di sviluppo. Con un unico codice permetterà di applicare uno sconto percentuale o fisso sull’ordine e offrire la spedizione gratuita per i metodi selezionati. Il calcolatore gratuito è già disponibile senza installazione.";
export const appTitle = "App Shopify per sconto e spedizione gratuita con un codice";
export const updates = [
  {
    "key": "code",
    "title": "Quando combinare gli sconti Shopify e quando usare un solo codice?",
    "metaTitle": "Combinare sconti Shopify o usare un codice unico?",
    "intro": "Shopify permette di combinare sconti compatibili sull’ordine e sulla spedizione. Se vuoi che entrambi dipendano dallo stesso codice, un’app può riunire le due categorie in un unico sconto.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Un buono sconto e un furgone con un segno di spunta rappresentano i due vantaggi."
    },
    "sources": [
      {
        "label": "Assistenza Shopify sulle combinazioni di sconti",
        "href": "https://help.shopify.com/it/manual/discounts/discount-combinations"
      },
      {
        "label": "Documentazione Shopify sugli sconti creati dalle app (in inglese)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "Lo sconto sull’ordine funziona ma la spedizione resta a pagamento? Verifica che la tariffa sia disponibile per l’indirizzo indicato e inclusa nell’offerta. Poi prova la spesa minima senza altri codici.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Una lente accanto a un furgone illustra la verifica della spedizione."
    },
    "sources": [
      {
        "label": "Assistenza Shopify sulla spedizione gratuita",
        "href": "https://help.shopify.com/it/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Assistenza Shopify sulle combinazioni di sconti",
        "href": "https://help.shopify.com/it/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-spedizione-gratuita-escludere-express",
    "kicker": "Regole di spedizione",
    "title": "Come offrire gratis solo la spedizione standard su Shopify",
    "metaTitle": "Spedizione gratuita su Shopify con express esclusa",
    "description": "Imposta una tariffa massima in Shopify e scopri quando il prezzo non basta per mantenere la spedizione express a pagamento.",
    "teaser": "Scopri quando basta un limite di prezzo per escludere la consegna express.",
    "intro": "Se la spedizione express costa sempre di più, escludi dallo sconto Shopify le tariffe superiori a un certo importo. Se i prezzi si sovrappongono, serve una regola per metodo di spedizione.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Scegli il limite",
        "body": [
          "Confronta la tariffa standard più alta con la tariffa express più bassa tra tutte le zone interessate. Un limite unico funziona solo se la prima è inferiore alla seconda.",
          "Con la standard a 4,90 € e la express a 12,90 €, attiva nello sconto per la spedizione gratuita l’esclusione delle tariffe superiori a 5 €."
        ]
      },
      {
        "title": "Individua le eccezioni",
        "body": [
          "In un’altra zona la standard costa 6 € e un corriere express locale chiede 5 €. Con un limite di 6 € entrambe sarebbero gratuite. La regola della tariffa più bassa sceglierebbe il corriere.",
          "Se prometti solo la standard gratuita, seleziona la tariffa per nome. Questa opzione è prevista in DealDuo."
        ]
      },
      {
        "title": "Verifica al checkout",
        "body": [
          "Usa lo stesso carrello in ogni zona. Su 80 € con il 10% di sconto, il totale previsto è 72 € con la standard gratuita e 84,90 € con la express da 12,90 €.",
          "Prova anche un indirizzo servito solo dalla express. Devono restare sia lo sconto sull’ordine sia l’intero costo della consegna."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Spedizione standard inclusa e consegna express con supplemento."
    },
    "sources": [
      {
        "label": "Assistenza Shopify sulla spedizione gratuita",
        "href": "https://help.shopify.com/it/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Documentazione Shopify sugli sconti creati dalle app (in inglese)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "calcolare-soglia-spedizione-gratuita-sconto",
    "kicker": "Redditività",
    "title": "Come calcolare la soglia per la spedizione gratuita con uno sconto",
    "metaTitle": "Soglia di spedizione gratuita con sconto: formula ed esempio",
    "description": "Calcola la spesa minima su Shopify in base a margine, costi e contributo desiderato. Confronta il 10% di sconto con 8 € fissi.",
    "teaser": "Scopri quanto deve spendere il cliente per coprire la spedizione e mantenere il contributo desiderato.",
    "intro": "Dividi la somma del costo di spedizione e del contributo desiderato per la differenza tra margine lordo percentuale e sconto percentuale. Usa prezzi al netto delle imposte prima dello sconto e ipotizza un margine costante.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Parti dai costi reali",
        "body": [
          "Se vendi a 100 € prodotti che ti costano 60 €, il margine lordo è del 40%. Dopo il 10% di sconto restano 30 € prima della spedizione. Considera il costo effettivo del pacco, anche se addebiti meno al cliente.",
          "Supponiamo che spedizione e imballaggio costino 5 € e che tu voglia conservare 13 € per ordine. Per semplicità escludiamo gli altri costi variabili."
        ]
      },
      {
        "title": "Confronta i due sconti",
        "body": [
          "Con il 10% di sconto la soglia è **(5 € + 13 €) ÷ (0,40 − 0,10) = 60 €**. Sottraendo da 60 € i 36 € di merce, 6 € di sconto e 5 € di spedizione restano 13 €.",
          "Per uno sconto fisso di 8 €, aggiungi l’importo al numeratore. **(5 € + 13 € + 8 €) ÷ 0,40 = 65 €**. Il carrello deve quindi valere 5 € in più."
        ]
      },
      {
        "title": "Verifica le ipotesi",
        "body": [
          "Ripeti il calcolo con articoli a margine inferiore e includi commissioni di pagamento e resi previsti. Se lo sconto percentuale raggiunge o supera il margine, aumentare la soglia non copre la spedizione in questo modello.",
          "Adatta la soglia netta ai prezzi esposti nel negozio. Il calcolatore DealDuo confronta i totali per il cliente e non conosce i tuoi costi di acquisto."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Calcolatrice e grafico a barre con una linea di soglia."
    },
    "sources": [
      {
        "label": "Shopify su costi di spedizione e margini (in inglese)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Assistenza Shopify sulla spedizione gratuita",
        "href": "https://help.shopify.com/it/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-sconto-primo-ordine",
    "kicker": "Nuovi clienti",
    "title": "Come limitare uno sconto Shopify al primo ordine",
    "metaTitle": "Sconto di benvenuto Shopify con segmenti di clienti",
    "description": "Riserva il codice di benvenuto ai clienti senza ordini e verifica se anche la spedizione gratuita è riservata a loro.",
    "teaser": "Perché un solo utilizzo per cliente non esclude chi ha già acquistato.",
    "intro": "Crea un segmento Shopify con `number_of_orders = 0` e riserva lo sconto a quel segmento. Anche un cliente abituale che non ha mai usato il codice rispetta il limite di un utilizzo per cliente.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Imposta le due condizioni",
        "body": [
          "Salva il segmento in Clienti e selezionalo nei criteri di idoneità dello sconto. Se vuoi evitare utilizzi ripetuti, aggiungi anche il limite di un uso per cliente.",
          "Lo storico degli ordini determina chi ha diritto allo sconto. Il limite determina quante volte si può usare quello specifico sconto."
        ]
      },
      {
        "title": "Chi riceve la spedizione gratuita?",
        "body": [
          "Una promozione automatica per tutto il negozio può valere anche per i clienti abituali. Verifica i requisiti dello sconto sulla spedizione e consenti la combinazione nelle impostazioni di entrambi gli sconti.",
          "Un codice unico semplifica l’inserimento. Verifica separatamente che l’app supporti il segmento scelto."
        ]
      },
      {
        "title": "Esegui tre prove",
        "body": [
          "Usa due profili con lo stesso carrello e indirizzo. Al checkout inserisci l’email o il telefono associato a ciascun profilo. Con il codice, il nuovo cliente deve ottenere entrambi i vantaggi e il cliente abituale nessuno.",
          "Prova anche il profilo nuovo senza codice. Se la spedizione è già gratuita, verifica che sia quello che vuoi prima di inviare la newsletter."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Profilo cliente verificato accanto a un buono per il primo ordine."
    },
    "sources": [
      {
        "label": "Assistenza Shopify sui segmenti di clienti e sui link agli sconti",
        "href": "https://help.shopify.com/it/manual/discounts/managing-discounts"
      },
      {
        "label": "Assistenza Shopify sulle combinazioni di sconti",
        "href": "https://help.shopify.com/it/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "creare-link-sconto-shopify",
    "kicker": "Newsletter",
    "title": "Creare un link di sconto Shopify per una collezione",
    "metaTitle": "Applicare un codice sconto Shopify tramite link",
    "description": "Crea un link con reindirizzamento a una collezione Shopify, prova l’email e scopri il limite dei codici creati dalle app.",
    "teaser": "Porta i clienti alla collezione con il codice già applicato.",
    "intro": "Copia il link condivisibile di un codice Shopify attivo. Aggiungi `?redirect=/collections/sale` per aprire la collezione. Restano validi i requisiti dello sconto.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Prepara il link",
        "body": [
          "Apri il codice salvato nella sezione Sconti e copia il link condivisibile. Sostituisci il dominio, il codice e il percorso della collezione con i tuoi.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Cosa trasmette il link?",
        "body": [
          "Un link condivisibile trasmette un solo sconto. Il reindirizzamento determina la pagina di destinazione. Non limita i prodotti idonei e non aggiunge un secondo sconto sulla spedizione.",
          "Per i codici creati da app di terze parti il pannello di Shopify non fornisce questo link. Consulta le istruzioni dell’app. DUO10 è un esempio."
        ]
      },
      {
        "title": "Prova l’email effettiva",
        "body": [
          "Apri un’email di prova sul telefono in una nuova sessione del browser. Tocca il pulsante, verifica la collezione e aggiungi un prodotto idoneo.",
          "Inserisci l’indirizzo e controlla separatamente lo sconto e le spese di spedizione. Ripeti senza link in una nuova sessione per individuare eventuali sconti automatici."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Un link collega un’email a un buono sconto."
    },
    "sources": [
      {
        "label": "Assistenza Shopify sui segmenti di clienti e sui link agli sconti",
        "href": "https://help.shopify.com/it/manual/discounts/managing-discounts"
      }
    ]
  }
];
