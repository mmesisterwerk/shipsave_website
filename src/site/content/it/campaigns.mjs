export default {
  "report": {
    "slug": "analizzare-codici-sconto-shopify",
    "title": "Come analizzare i codici sconto su Shopify",
    "metaTitle": "Codici sconto Shopify e pagamenti dopo i rimborsi",
    "kicker": "Risultati",
    "intro": "Tre clienti hanno usato un codice e pagato 270 €. Dopo una settimana rimborsi 30 €. I pagamenti dopo il rimborso ammontano a 240 €. Per sapere quanta parte della serie è stata utilizzata, invece, controlla il numero dei codici riscattati.",
    "description": "Confronta utilizzi e pagamenti dopo i rimborsi, distingui lo sconto sui prodotti dalla spedizione gratuita ed evita di contare due volte lo stesso ordine.",
    "sections": [
      {
        "id": "native",
        "title": "Dove trovare le vendite per codice su Shopify",
        "body": [
          "Nei report di Shopify cerca le vendite per codice sconto. Seleziona le date della campagna e verifica se la riga indica il nome dello sconto o il singolo codice. Il report considera gli articoli interessati. Per uno zaino scontato e una borraccia a prezzo pieno il pagamento comprende entrambi gli articoli, anche quando nel report compare solo lo zaino.",
          {
            "note": "Un ordine con più sconti può comparire su più righe. Controlla i numeri degli ordini prima di sommare le campagne."
          }
        ]
      },
      {
        "id": "case",
        "title": "Tre ordini e un rimborso parziale",
        "body": [
          "Ogni codice dà diritto al 10% sui prodotti e alla spedizione standard gratuita del valore di 4,90 €. I prezzi includono le imposte. Solo il secondo ordine riceve un rimborso parziale.",
          {
            "table": {
              "head": [
                "Codice",
                "Prodotti",
                "Pagato",
                "Rimborso",
                "Saldo"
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
                  "Totale",
                  "300 €",
                  "270 €",
                  "30 €",
                  "240 €"
                ]
              ]
            }
          },
          "Gli sconti originari di 30 € sui prodotti e 14,70 € sulla spedizione sono già inclusi nel calcolo. Il pagamento medio dopo il rimborso è pari a 80 € per ordine. La fattura del corriere indica la spesa effettiva di spedizione."
        ]
      },
      {
        "id": "rates",
        "title": "Quale percentuale dei codici è stata utilizzata?",
        "body": [
          "Dei dieci codici creati, solo sei sono stati distribuiti nella [newsletter](guide:newsletter). Tre utilizzi danno due percentuali diverse.",
          {
            "table": {
              "head": [
                "Indicatore",
                "Calcolo",
                "Tasso"
              ],
              "rows": [
                [
                  "Serie utilizzata",
                  "3 su 10 creati",
                  "30%"
                ],
                [
                  "Codici distribuiti utilizzati",
                  "3 su 6 inviati",
                  "50%"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Come leggere i dati di DealDuo",
        "body": [
          "Scegli il periodo in base al fuso orario del negozio. DealDuo esclude gli ordini annullati e attribuisce i rimborsi alla data dell’ordine originario. Ripeti il controllo alla fine del periodo di reso. Il CSV giornaliero raggruppa ordini, pagamenti dopo i rimborsi, sconti originari sui prodotti e sulle spedizioni e importi rimborsati.",
          "I primi due ordini risalgono allo stesso giorno. Il CSV riporta quindi 132 € il primo giorno e 108 € il secondo. Consulta i pagamenti per codice nell’app. Con due codici, l’importo intero compare su entrambi, ma nel totale conta una sola volta.",
          "Il monitoraggio inizia alla prima apertura delle statistiche. Un utilizzo comunicato in ritardo può comparire il giorno dopo. Un trattino indica un dato mancante. I valori di oggi sono provvisori.",
          "La classifica Pro comprende tutti gli utilizzi dall’inizio. Il confronto richiede periodi completi. Per ordini di oltre 60 giorni serve un’autorizzazione aggiuntiva di Shopify."
        ]
      },
      {
        "id": "checklist",
        "title": "Confrontare due serie",
        "body": [
          "Crea una [serie separata per ogni canale](guide:bulk). Lascia lo stesso tempo per i resi e verifica annullamenti, ordini di prova e duplicati.",
          {
            "ol": [
              "Annota quanti codici hai creato e quanti ne hai distribuiti.",
              "Con dieci codici creati, sei inviati e tre utilizzati, hai consumato il 30% della serie e il 50% dei codici inviati.",
              "Confronta periodi della stessa durata. Dividendo 240 € per sei ottieni 40 € per codice inviato."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Posso sommare i pagamenti dei singoli codici?",
        "a": "Se un ordine ha due codici, il pagamento intero compare su entrambi. Nel totale generale l’ordine conta una volta sola."
      },
      {
        "q": "Lo sconto sulla spedizione indica la mia spesa?",
        "a": "Misura il risparmio del cliente. Controlla la fattura del corriere per conoscere la spesa effettiva."
      },
      {
        "q": "Quale periodo posso analizzare?",
        "a": "Free comprende fino a 14 giorni di ordini e sette di utilizzi. Pro mostra fino a 90 giorni di utilizzi dalla prima rilevazione. Lo storico degli ordini dipende dai permessi Shopify."
      },
      {
        "q": "Un codice usato indica una vendita in più?",
        "a": "Alcuni clienti avrebbero comprato comunque. Confronta due gruppi scelti a caso, con e senza offerta, per stimare le vendite aggiuntive."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Report sulle vendite",
        "href": "https://help.shopify.com/it/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Esportare gli sconti",
        "href": "https://help.shopify.com/it/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Calcola il tasso di utilizzo dei codici monouso",
      "labels": [
        "Creati",
        "Distribuiti",
        "Utilizzati"
      ],
      "results": [
        "Sui codici creati",
        "Sui codici distribuiti",
        "Da distribuire"
      ],
      "reset": "Carica esempio",
      "error": "Usa numeri interi da zero in su. I codici utilizzati non possono superare quelli distribuiti, né quelli distribuiti superare quelli creati.",
      "download": "Scarica il report giornaliero di esempio (CSV)",
      "columns": [
        "Data",
        "Ordini",
        "Pagamenti dopo i rimborsi",
        "Sconti sui prodotti",
        "Sconti sulla spedizione",
        "Rimborsi"
      ]
    }
  },
  "bulk": {
    "title": "Come creare fino a 1.000 codici sconto Shopify in blocco",
    "metaTitle": "Creare codici sconto in blocco su Shopify",
    "description": "Genera codici Shopify monouso, controlla il CSV e assegna un codice diverso a ogni pacco o iscritto alla newsletter.",
    "intro": "Prepara 1.000 pacchi. Ogni cartolina deve offrire il 10% sul prossimo ordine e la spedizione standard gratuita con un unico codice. Imposta le condizioni una volta, genera i codici in blocco e verifica il file prima della stampa.",
    "sections": [
      {
        "id": "choice",
        "title": "Un codice da 1.000 utilizzi o 1.000 codici unici?",
        "body": [
          "Se qualcuno pubblica il codice comune su un forum, altri utenti possono esaurire l’intera disponibilità. Un codice monouso condiviso può essere riscattato una sola volta.",
          {
            "table": {
              "head": [
                "Obiettivo",
                "Impostazione",
                "Verifica"
              ],
              "rows": [
                [
                  "Offerta pubblica",
                  "Codice condiviso",
                  "Limite complessivo"
                ],
                [
                  "Un buono per pacco",
                  "Un codice per cartolina",
                  "Ogni posizione è diversa"
                ],
                [
                  "Un vantaggio per cliente",
                  "Limite per cliente",
                  "Due codici sullo stesso account"
                ]
              ]
            }
          },
          {
            "note": "Un codice unico può essere inoltrato. Senza un limite per cliente, chi possiede due codici può usarli per due ordini distinti."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Prepara la serie su Shopify",
        "body": [
          {
            "ol": [
              "Separa i pacchi dalle campagne email per confrontare i risultati dei due canali.",
              "In DealDuo Pro scegli uno sconto sui prodotti oppure abbinalo alla spedizione gratuita. Qui applichiamo il 10% all’ordine e azzeriamo soltanto la tariffa Standard. Il servizio espresso resta a pagamento.",
              "Controlla le date e il fuso orario del negozio. Usa un codice di prova separato con le stesse condizioni per mantenere disponibili tutti i 1.000 codici.",
              "Indica la quantità e un prefisso come PACCO. Ogni serie Pro contiene da 2 a 1.000 codici. Attendi la conferma di Shopify.",
              "Esporta il CSV. Conta i codici presenti e i valori distinti escludendo l’intestazione. Entrambi i conteggi devono dare 1.000."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Quante serie servono per 1.500 cartoline?",
        "body": [
          "Usa due prefissi e condizioni identiche per riconoscere le scatole. Cerca i duplicati anche tra i due file.",
          {
            "table": {
              "head": [
                "Cartoline",
                "Serie Pro",
                "Codici distinti"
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
          "L’[API Admin di Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) accetta fino a 250 codici per richiesta per questa operazione. Un’app può effettuare più richieste per la stessa serie. Non devi dividere manualmente 1.000 cartoline in quattro file."
        ]
      },
      {
        "id": "editor",
        "title": "Controlla il CSV prima di stampare",
        "body": [
          "Importa il file di DealDuo in UTF-8 con il punto e virgola come separatore. Leggi i codici come testo per conservare gli zeri iniziali. Conserva l’originale con stato e utilizzi e assegna le posizioni in una copia.",
          {
            "table": {
              "head": [
                "Posizione",
                "Codice di esempio"
              ],
              "rows": [
                [
                  "0001",
                  "PACCO-7QBK"
                ],
                [
                  "0002",
                  "PACCO-M9XR"
                ],
                [
                  "0003",
                  "PACCO-4NDT"
                ]
              ]
            }
          },
          "Confronta la prima cartolina, una centrale e l’ultima con le rispettive righe. Se tutte riportano PACCO-7QBK, la stampa unione sta ripetendo il primo record.",
          {
            "note": "Shopify permette di [esportare gli sconti in CSV](https://help.shopify.com/it/manual/discounts/export-discount-codes). La stessa funzione non importa codici. Una lista di stringhe casuali da sola non crea sconti validi al pagamento."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Come riprendere una serie interrotta",
        "body": [
          "Se Shopify conferma 749 codici su 1.000, verifica se l’elaborazione è ancora in corso prima di riprendere la stessa serie. A elaborazione conclusa mancano 251 codici. Controlla di nuovo tutto l’elenco.",
          "Registra le cartoline spedite. Un codice inutilizzato potrebbe essere già in viaggio. Per le email segui la [guida alle newsletter](guide:newsletter). A fine offerta [analizza i pagamenti per codice](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Posso creare questi codici gratis?",
        "a": "Shopify permette di creare un codice condiviso. DealDuo Free include un codice singolo attivo. Per serie da 2 a 1.000 codici serve Pro."
      },
      {
        "q": "Posso caricare il mio elenco di codici?",
        "a": "Per valori prestabiliti usa uno strumento di importazione compatibile o l’API Admin. Qui generiamo codici nuovi in DealDuo."
      },
      {
        "q": "Serve un secondo buono per la spedizione?",
        "a": "L’offerta combinata applica entrambi i vantaggi con un solo codice. Verifica la tariffa con un carrello idoneo."
      },
      {
        "q": "Che cosa succede ai codici distribuiti se passo a Free?",
        "a": "Le serie Pro vengono sospese al termine del periodo pagato. Mantieni Pro fino alla scadenza promessa."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Limiti di utilizzo",
        "href": "https://help.shopify.com/it/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Esportare gli sconti",
        "href": "https://help.shopify.com/it/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Come inviare codici sconto Shopify unici nella newsletter",
    "metaTitle": "Codici sconto Shopify per la newsletter",
    "description": "Pianifica una campagna con un codice Shopify per iscritto, un modello di email, tre carrelli di prova e un esempio di tasso di utilizzo.",
    "intro": "Una cliente riceve un buono lunedì e un promemoria giovedì. Troverà lo stesso codice nei due messaggi? Salva l’abbinamento prima del primo invio per evitare buoni doppi e misurare la campagna.",
    "sections": [
      {
        "id": "case",
        "title": "Quanti nuovi codici ti servono?",
        "body": [
          "Il file contiene 500 righe, di cui 20 duplicate. Trenta persone hanno già un codice valido e inutilizzato per questa offerta. Il promemoria deve riproporre il loro codice.",
          {
            "table": {
              "head": [
                "Passaggio",
                "Calcolo",
                "Risultato"
              ],
              "rows": [
                [
                  "Elimina i duplicati",
                  "500 − 20",
                  "480 contatti"
                ],
                [
                  "Mantieni gli abbinamenti",
                  "480 − 30",
                  "450 nuovi codici"
                ],
                [
                  "Dividi i gruppi",
                  "450 + 30",
                  "480 destinatari"
                ]
              ]
            }
          },
          "Invia la prima email ai 450 nuovi contatti e riserva il promemoria agli altri 30. Prima di ogni invio ricontrolla disiscrizioni e indirizzi bloccati."
        ]
      },
      {
        "id": "checklist",
        "title": "Abbina il codice Shopify al destinatario",
        "body": [
          {
            "ol": [
              "Definisci l’offerta. Qui proponiamo il 10% sugli zaini a partire da 60 € di spesa in zaini e spedizione standard gratuita in Germania. L’espresso resta a pagamento.",
              "Crea una [serie di 450 codici monouso](guide:bulk) in DealDuo Pro. Scegli un prefisso e imposta la scadenza nel fuso orario del negozio.",
              "Salva insieme ID del contatto, campagna e codice. Usa un campo o un elenco per campagna per preservare le assegnazioni precedenti.",
              "Invia due email di prova con codici dedicati. I due contatti devono ricevere valori diversi. Inviando di nuovo allo stesso contatto deve comparire il codice iniziale.",
              "Blocca i messaggi con il campo vuoto e controlla i duplicati. Un codice pubblico di riserva aggirerebbe il limite di un utilizzo."
            ]
          },
          "DealDuo genera i codici. La piattaforma email li distribuisce. Per [caricare i coupon in Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), copia quelli disponibili in un CSV con una sola colonna chiamata **Coupon**. Lascia stato e utilizzi nell’originale. Verifica che siano state accettate 450 righe. Scegli un solo metodo di distribuzione, una riserva di coupon o un campo fisso per contatto."
        ]
      },
      {
        "id": "editor",
        "title": "Modello di email con sconto e spedizione gratuita",
        "body": [
          "**Oggetto** · Il tuo prossimo zaino arriva con spedizione gratuita",
          "**Anteprima** · Risparmia il 10% da 60 € di spesa in zaini con spedizione standard gratuita in Germania.",
          "**Messaggio** · Pronti per la prossima escursione? Fino a domenica 14 marzo 2027 alle 23:59, ora di Berlino, hai il 10% di sconto sugli zaini spendendo almeno 60 € in questa categoria. Inserisci il codice monouso **[IL TUO CODICE]** al pagamento. La spedizione standard in Germania è gratuita. L’espresso ha un costo aggiuntivo.",
          "**Pulsante** · Scopri gli zaini",
          "Sostituisci il segnaposto con il campo coupon e collega la collezione. Se usi un link di sconto, verifica che contenga il codice del messaggio. Un parametro come utm_campaign=zaini_marzo identifica il traffico. Tieni il codice personale fuori dal parametro."
        ]
      },
      {
        "id": "tests",
        "title": "Tre carrelli da provare",
        "body": [
          "Supponiamo che la spedizione standard in Germania costi 4,90 €. Per la soglia contano solo gli zaini prima dello sconto.",
          {
            "table": {
              "head": [
                "Carrello",
                "Spedizione",
                "Risultato atteso"
              ],
              "rows": [
                [
                  "Zaino da 59 € e borraccia da 12 €",
                  "Standard",
                  "Nessuno sconto, spedizione 4,90 €"
                ],
                [
                  "Zaino da 60 €",
                  "Standard",
                  "6 € di sconto, spedizione gratuita"
                ],
                [
                  "Zaino da 80 €",
                  "Espressa",
                  "8 € di sconto, tariffa espressa intera"
                ]
              ]
            }
          },
          "Completa un acquisto di prova con un codice separato. Prova a riutilizzarlo e verifica la scadenza con una seconda offerta di breve durata."
        ]
      },
      {
        "id": "measure",
        "title": "Invia il promemoria e analizza la campagna",
        "body": [
          "Aggiorna gli utilizzi prima del promemoria tenendo conto di possibili ritardi. Escludi chi ha già acquistato. Ricorda agli altri il codice iniziale e la data di scadenza.",
          "**Oggetto del promemoria** · Il buono per il tuo zaino scade domenica",
          "Se tutte le 450 email iniziali sono state consegnate e sono stati usati 45 codici, il tasso è **45 ÷ 450 = 10%**. I 30 codici precedenti restano separati. Un promemoria con lo stesso codice non aumenta il numero di buoni distribuiti.",
          "Confronta [pagamenti dopo i rimborsi e sconti sulla spedizione](guide:report). Per valutare la spedizione gratuita dividi il pubblico casualmente. Mantieni prodotti, sconto, date e orario di invio. Confronta i pagamenti per prima email consegnata e i tuoi costi di trasporto effettivi."
        ]
      }
    ],
    "questions": [
      {
        "q": "Serve una newsletter diversa per ogni iscritto?",
        "a": "Basta un modello con un campo dinamico. Prova il messaggio finale con due contatti."
      },
      {
        "q": "Il buono può essere inoltrato?",
        "a": "Sì. Può usarlo la prima persona che soddisfa le condizioni. Limita la clientela ammessa per offerte esclusive."
      },
      {
        "q": "Come gestisco i codici delle email respinte?",
        "a": "Separali e verifica il motivo prima di riassegnarli, anche se risultano inutilizzati in Shopify."
      },
      {
        "q": "Perché i clic differiscono dagli utilizzi?",
        "a": "Si può acquistare dopo un clic senza codice o digitare il codice senza cliccare. Misura i due dati separatamente."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Caricare i coupon",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Codici sconto",
        "href": "https://help.shopify.com/it/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
