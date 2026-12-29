export default {
  "hub": "Strumenti",
  "tests": "Test al check-out",
  "about": "Chi c’è dietro DealDuo",
  "hubIntro": "Organizza le promozioni Shopify con nove strumenti e confronti gratuiti. I calcoli avvengono nel browser.",
  "testsIntro": "Cinque prove in un negozio di sviluppo Shopify mostrano gli importi finali e i casi in cui un codice è stato rifiutato.",
  "aboutIntro": "boncici ecom sviluppa DealDuo in Germania. Vogliamo che i commercianti possano verificare gli effetti di un codice prima di inviare la campagna.",
  "owner": "Sviluppo e redazione",
  "method": "Come eseguiamo i test",
  "methodText": "In un negozio di sviluppo Shopify impostiamo un’offerta con prezzi noti. Confrontiamo i totali con e senza codice, cambiamo una condizione e controlliamo prodotti e spedizione separatamente. Simuliamo gli ordini per verificare gli utilizzi. Le tabelle riportano importi in euro senza dati personali.",
  "testNote": "I risultati riguardano la configurazione provata. Profili di spedizione, gruppi di clienti e altri sconti possono cambiare il risultato.",
  "readTest": "Leggi la prova",
  "details": "In dettaglio",
  "use": "Prova",
  "readAlso": "Approfondimenti",
  "findings": {
    "bulk": "Quattro serie hanno prodotto 2.503 codici distinti. Dopo un’interruzione erano confermati 251 degli ultimi 252 codici. Alla ripresa, il file conteneva esattamente 252 codici univoci. Abbiamo verificato dieci esportazioni CSV.",
    "shipping": "Con 100 € di prodotti e 10 € di sconto, DHL Paket costava 6,49 €. Ha funzionato il nome «DHL Paket». Con il titolo completo di corriere la spedizione è rimasta a pagamento. Lo stesso è successo con un limite inferiore di un centesimo.",
    "stack": "Due sconti cumulabili hanno portato l’ordine a 49,99 €. Cambiando profilo sono venuti meno esattamente i 5 € del segmento. L’altro sconto è rimasto. In una prova separata due sconti incompatibili non si sono sommati.",
    "limits": "Abbiamo simulato un ordine per ogni serie grande. Shopify ha rifiutato il codice usato e ne ha accettato un altro della stessa serie. Il conteggio si è aggiornato in ritardo. Alla chiusura sono stati bloccati anche i codici inutilizzati.",
    "products": "Con il 10% da 60 € e spedizione gratuita da 80 €, contavano solo i prodotti idonei. L’accessorio da 24,90 € non ha contribuito alla soglia. Una seconda unità idonea ha reso gratuita la consegna espressa."
  },
  "copy": "Copia",
  "copied": "Copiato",
  "next": "Nuovo codice",
  "download": "Scarica CSV",
  "prefixHint": "Da 1 a 10 lettere (A–Z) o cifre",
  "local": "I codici vengono creati nel browser. Attivali su Shopify prima di distribuirli. I codici esistenti non vengono controllati.",
  "blank": "Controlla i valori indicati.",
  "postage": "Spese di spedizione",
  "margin": "Margine prima dello sconto",
  "target": "Importo da conservare",
  "impossible": "Il margine deve superare lo sconto.",
  "accepted": "Accettato",
  "excluded": "Rifiutato",
  "required": "Valore minimo dell’ordine",
  "eligible": "Articoli idonei",
  "paid": "Altri articoli",
  "need": "Cosa stai organizzando?",
  "simple": "Un codice per tutti i clienti",
  "advanced": "Tariffa di spedizione specifica, costo massimo o paese di consegna",
  "audience": "Clienti, segmenti o mercati specifici",
  "threshold": "Soglia separata per la spedizione gratuita",
  "currencies": "Importo diverso per valuta",
  "longer": "Più di 7 giorni di utilizzi o 14 giorni di ordini",
  "exportExisting": "Esportare una serie esistente in CSV",
  "simultaneous": "Campagne simultanee",
  "listOnly": "Importare codici esistenti",
  "basic": "Due sconti separati",
  "auto": "Combinazione automatica",
  "nativeTip": "In Shopify puoi consentire la combinazione su entrambi gli sconti.",
  "autoTip": "La scheda indica combinazioni automatiche di sconti su prodotti, ordine e spedizione.",
  "listTip": "La scheda descrive la generazione di codici univoci e l’importazione di elenchi esistenti.",
  "comboTip": "Un unico codice unisce sconto e regola di spedizione. DealDuo supporta anche serie di massimo 1.000 codici.",
  "pages": {
    "bulk": {
      "slug": "codici-in-serie",
      "title": "Generatore di codici sconto Shopify in serie",
      "intro": "Genera fino a 1.000 codici diversi con un prefisso comune e scarica l’elenco CSV per la tua campagna.",
      "tip": "Attendi l’attivazione prima della stampa. Con DealDuo Pro imposti le regole per ciascuna serie e controlli quali codici sono stati usati."
    },
    "combo": {
      "slug": "sconto-spedizione-gratuita",
      "title": "Calcola sconto e spedizione gratuita su Shopify",
      "intro": "Confronta i totali con consegna standard ed espressa per lo stesso codice. Qui solo la standard è gratuita.",
      "tip": "Il cliente risparmia lo sconto e il costo della consegna standard. Con la consegna espressa paga la tariffa intera oltre al prezzo scontato dei prodotti."
    },
    "generator": {
      "slug": "generatore-codici",
      "title": "Generatore gratuito di codici sconto Shopify",
      "intro": "Crea un codice con il tuo prefisso. Copialo nello sconto Shopify o genera una nuova versione.",
      "tip": "Il prefisso identifica l’offerta. Per un codice monouso imposta il limite di un utilizzo su Shopify."
    },
    "csv": {
      "slug": "esportazione-csv",
      "title": "Prova il CSV dei codici sconto Shopify",
      "intro": "Filtra una serie di esempio per stato e scarica solo le righe corrispondenti per verificare il formato prima dell’importazione.",
      "tip": "Apri il file in UTF-8 con il punto e virgola come separatore. Un codice inutilizzato potrebbe essere già stato inviato."
    },
    "products": {
      "slug": "sconto-prodotti",
      "title": "Sconto prodotto in un carrello misto Shopify",
      "intro": "Applica il 10% ai soli prodotti selezionati e confronta due regole di spedizione in presenza di articoli esclusi.",
      "tip": "Con la regola rigorosa basta un articolo escluso per pagare la spedizione. Per la soglia contano solo gli articoli idonei. Lo sconto resta limitato a questi ultimi."
    },
    "compare": {
      "slug": "confronto-app-sconti",
      "title": "App per sconti Shopify a confronto",
      "intro": "Confronta Shopify, DealDuo, OneCode e Bulk Discount Code Bot per quattro esigenze comuni del tuo negozio.",
      "tip": "Le funzioni delle altre app provengono dalle schede collegate. Non le abbiamo provate direttamente. Verifica prezzi e requisiti con ciascun fornitore."
    },
    "shipping": {
      "slug": "soglia-spedizione-gratuita",
      "title": "Calcolo della soglia di spedizione gratuita su Shopify",
      "intro": "Quanto deve spendere un cliente per lasciarti il margine desiderato dopo sconto e spedizione? Inserisci i tuoi costi.",
      "tip": "Dividi la somma di spedizione e importo desiderato per il margine percentuale meno la percentuale di sconto. Usa valori al netto delle imposte e includi gli altri costi nell’obiettivo."
    },
    "plans": {
      "slug": "free-o-pro",
      "title": "DealDuo Free o Pro per il tuo negozio",
      "intro": "Scegli una campagna e confronta le tariffe previste nella valuta di fatturazione del negozio.",
      "tip": "Free è adatto a promozioni consecutive che usano le funzioni incluse. Per una soglia di spedizione separata o per selezionare i clienti serve Pro anche con un solo codice. Il prezzo dipende dalla valuta di fatturazione di Shopify, indipendentemente da quella del checkout."
    },
    "newsletter": {
      "slug": "codici-newsletter",
      "title": "Pianifica i codici Shopify per la newsletter",
      "intro": "Quanti nuovi codici ti servono? Sottrai i contatti duplicati e i destinatari che ne hanno già uno.",
      "tip": "Conta i codici già assegnati dopo aver rimosso i duplicati. Nei promemoria conserva il codice iniziale di ciascun destinatario."
    }
  },
  "csvCode": "Codice",
  "redemptions": "Utilizzi",
  "csvUsed": "Utilizzato",
  "csvUnused": "Non utilizzato",
  "contactTitle": "Contatta il team di DealDuo",
  "hubTitle": "Strumenti per le promozioni su Shopify",
  "testsTitle": "Cinque test al checkout di Shopify",
  "reportTitles": {
    "bulk": "2.503 codici sconto e dieci file CSV",
    "shipping": "DHL Paket e il limite di 6,49 €",
    "stack": "Due sconti e un cambio di cliente",
    "limits": "Si può riutilizzare lo stesso codice?",
    "products": "Quali articoli contano per la spedizione gratuita?"
  },
  "batches": "Lotti di massimo 1.000 codici",
  "match": "Soluzione consigliata"
};
