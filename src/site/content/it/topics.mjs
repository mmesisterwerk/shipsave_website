export default {
  "bulk": {
    "title": "Creare 1.000 codici sconto univoci su Shopify",
    "intro": "Con DealDuo Pro imposti le condizioni una sola volta e generi fino a 1.000 codici diversi per serie.",
    "steps": [
      "Crea una serie con il solo sconto o aggiungi la spedizione gratuita. Scegli il valore, i prodotti e le date.",
      "Inserisci la quantità e un breve prefisso. Attendi la conferma di Shopify e verifica il totale prima di esportare."
    ],
    "sample": "Per inserire un biglietto in 300 pacchi, crea 300 codici con il prefisso GRAZIE. Stampa un codice diverso su ciascun biglietto.",
    "caution": "Se la serie è incompleta, controlla quali codici esistono già prima di generarne altri."
  },
  "csv": {
    "title": "Esportare i codici sconto Shopify in formato CSV",
    "intro": "Scarica la serie completa per il tuo archivio oppure esporta solo i codici che ti servono.",
    "steps": [
      "Apri la serie e filtra i codici in base allo stato di utilizzo. Restringi i risultati con il campo di ricerca.",
      "Controlla il numero di risultati ed esporta la selezione in CSV. Nel foglio di calcolo importa la colonna dei codici come testo."
    ],
    "sample": "Se sono stati usati 65 codici su 200, il file dei codici inutilizzati contiene 135 righe di dati più l’intestazione.",
    "caution": "Un codice inutilizzato potrebbe essere già stato inviato. Controlla lo storico degli invii prima di assegnarlo di nuovo."
  },
  "products": {
    "title": "Limitare uno sconto Shopify a prodotti o collezioni",
    "intro": "Solo gli articoli selezionati concorrono a raggiungere la soglia minima di spesa.",
    "steps": [
      "Scegli prodotti, varianti o collezioni nell’editor. Questa selezione è inclusa in Free.",
      "Con Free, tutti gli articoli devono rientrare nella selezione per ottenere la spedizione gratuita. Con Pro puoi invece fissare una soglia separata per gli articoli selezionati."
    ],
    "sample": "Uno zaino da 60 € rientra nella promozione, una sciarpa da 20 € resta esclusa. Il carrello da 80 € non raggiunge la soglia di 70 € in zaini.",
    "caution": "Con la regola più restrittiva, lo sconto sullo zaino può restare valido anche se la spedizione è a pagamento."
  },
  "newsletter": {
    "title": "Inviare codici Shopify univoci nella newsletter",
    "intro": "Assegna un codice diverso a ogni iscritto e invia la campagna dalla tua piattaforma di email marketing.",
    "steps": [
      "Elimina gli indirizzi duplicati. Crea un codice per destinatario ed esporta la serie.",
      "Abbina ogni contatto a un codice. Importalo in un campo personalizzato e inserisci il campo nel modello dell’email."
    ],
    "sample": "Invia due messaggi di prova a indirizzi tuoi. Entrambi devono mostrare la stessa offerta con codici diversi.",
    "caution": "Conserva gli abbinamenti per riutilizzare il codice originale nei promemoria."
  },
  "customers": {
    "title": "Riservare uno sconto Shopify a un solo cliente",
    "intro": "Collega un’offerta personale alla scheda del cliente in Shopify.",
    "steps": [
      "In Pro, apri le condizioni per i clienti e scegli la scheda corretta. Shopify richiede l’accesso in lettura all’installazione.",
      "Imposta un limite di utilizzo. Prova il codice al checkout con un account ammesso e con un altro account di prova."
    ],
    "sample": "Per una consegna in ritardo offri 10 € sul prossimo ordine. Seleziona il cliente interessato e consenti un solo utilizzo.",
    "caution": "In caso di omonimia verifica la scheda in Shopify. Inserire il nome nel codice non ne limita l’utilizzo."
  },
  "limits": {
    "title": "Limitare un codice sconto Shopify a un solo utilizzo",
    "intro": "Puoi limitare gli utilizzi complessivi, quelli per cliente o quelli di ogni codice della serie.",
    "steps": [
      "Imposta il limite totale a uno per accettare solo il primo ordine. Per una promozione pubblica puoi scegliere un utilizzo per cliente.",
      "Crea una serie se ogni biglietto o email richiede un codice monouso diverso."
    ],
    "sample": "Per 50 biglietti servono 50 codici. Un codice condiviso con un solo utilizzo complessivo si esaurirebbe al primo acquisto.",
    "caution": "Chi possiede due codici diversi della serie può effettuare due ordini."
  },
  "creator": {
    "title": "Gestire i codici sconto Shopify per influencer",
    "intro": "Crea una promozione per ogni collaborazione per confrontare gli utilizzi dei singoli codici.",
    "steps": [
      "Scegli un codice breve e leggibile. Imposta i prodotti promossi e una data di fine.",
      "Usa Pro se le promozioni si sovrappongono. Per i codici individuali esporta una serie separata per ogni partner."
    ],
    "sample": "LENA10 e MIKA10 offrono entrambi il 10% sugli zaini. Puoi controllare separatamente gli utilizzi.",
    "caution": "Un codice può finire sui siti di coupon. Il numero di utilizzi da solo non misura le vendite aggiuntive generate dalla collaborazione."
  },
  "schedule": {
    "title": "Programmare gli sconti Shopify con inizio e fine",
    "intro": "Imposta le date in anticipo per far partire la promozione anche quando non sei online.",
    "steps": [
      "Scegli quando iniziare e terminare. Confronta il fuso orario del negozio con quello dell’invio programmato.",
      "Controlla se altre offerte sono attive nello stesso periodo. Con Free due promozioni con codice singolo possono susseguirsi senza pause."
    ],
    "sample": "L’offerta del venerdì termina sabato alle 10 e quella del fine settimana inizia sabato alle 10. Basta Free.",
    "caution": "La mezzanotte segna l’inizio del giorno selezionato. Per includere tutta la domenica, imposta la fine alle 00:00 di lunedì."
  },
  "debug": {
    "title": "Perché il mio codice sconto Shopify non funziona?",
    "intro": "Inizia con un solo prodotto idoneo e rimuovi gli altri sconti per individuare la causa.",
    "steps": [
      "Verifica il codice, le date e gli utilizzi rimasti. Controlla il cliente e il subtotale degli articoli inclusi.",
      "Se manca solo la spedizione gratuita, inserisci un indirizzo. Controlla la tariffa e prova a rimuovere i prodotti esclusi."
    ],
    "sample": "Con il 10% di sconto e la spedizione standard gratuita, la spedizione espressa rimane a pagamento. Seleziona la standard e confronta i totali.",
    "caution": "Le modifiche e gli utilizzi recenti potrebbero comparire in ritardo. Aggiorna la pagina prima di emettere un altro codice."
  },
  "stack": {
    "title": "Combinare gli sconti Shopify senza conflitti",
    "intro": "Per applicare insieme due offerte distinte, ciascuna deve consentire la categoria di sconto dell’altra.",
    "steps": [
      "Apri entrambe le offerte e verifica le combinazioni consentite per prodotti, ordine e spedizione.",
      "Prova i codici prima singolarmente e poi insieme. Confronta prezzi dei prodotti, subtotale e spese di spedizione."
    ],
    "sample": "Lo sconto sui prodotti deve ammettere gli sconti sulla spedizione e viceversa.",
    "caution": "Un codice combinato DealDuo riunisce due vantaggi. Per un ulteriore sconto valgono comunque le regole di combinazione."
  }
};
