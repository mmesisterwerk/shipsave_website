export default {
  "code": {
    "title": "Cosa succede se il cliente dimentica il codice?",
    "text": "Se offri la spedizione gratuita a tutti da 60 €, puoi abbinare uno sconto automatico sulla spedizione al codice della newsletter. Se il vantaggio è riservato agli iscritti, la stessa regola lo estenderebbe anche agli altri visitatori. Annota le due tariffe prima di inserire il codice. Nel nostro negozio di prova un articolo da 60 € ha ricevuto il 10% di sconto e una sola tariffa è scesa a zero. Con la consegna espressa lo sconto di 6 € è rimasto.",
    "q": "Perché il cliente paga l’intera tariffa espressa?",
    "answer": "Cambiando servizio rinuncia alla spedizione standard gratuita. Per la consegna espressa paga il prezzo normale, salvo altre offerte applicabili. Indica il servizio incluso già nell’annuncio.",
    "focus": {
      "title": "Quando convengono 10 € invece del 10%?",
      "body": [
        "Confronta due offerte con la stessa spedizione gratuita. La prima toglie 10 € per ordine, la seconda il 10% del valore dei prodotti. Su 60 € di spesa il cliente paga 50 € con lo sconto fisso e 54 € con la percentuale. L’importo fisso gli fa risparmiare 4 € in più.",
        "A 100 € le due offerte si equivalgono. A 150 € il 10% vale già 15 €. Per trovare il punto di pareggio dividi l’importo fisso per la percentuale espressa in decimali. Qui 10 diviso 0,10 dà 100. La spedizione gratuita identica non cambia il risultato.",
        "Se vendi prodotti costosi, uno sconto fisso per ordine rende più prevedibile il costo della campagna. Prova con due pezzi e verifica che i 10 € vengano sottratti una volta sola. Includi anche la spedizione nel [calcolo della spesa minima](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Individuare il nome esatto di una tariffa calcolata",
    "text": "Al primo tentativo non compariva alcuna tariffa DHL. Abbiamo ripetuto la prova con scorte in una sede di spedizione con indirizzo completo. Su un prodotto da 100 € il corriere ha calcolato 6,49 €. Dopo 10 € di sconto sul prodotto il totale con spedizione era 96,49 €. Tra una prova e l’altra abbiamo rimosso il codice per verificare il ritorno a 106,49 €.",
    "q": "Devo anteporre il nome del corriere a quello del servizio?",
    "answer": "Parti dal nome del servizio nelle impostazioni di spedizione. Nel nostro test funzionava «DHL Paket». Copiando l’intestazione completa «DHL Germany DHL Paket», le spese restavano a carico del cliente."
  },
  "express": {
    "title": "Quattro regole a confronto sullo stesso carrello",
    "text": "Con il 10% di sconto su 80 € i prodotti costano 72 €. Nella prima zona la consegna standard costa 4,90 € e quella espressa 12,90 €. Nella seconda la standard costa 6 € e un corriere espresso locale chiede 5 €. Guarda quale servizio diventa gratuito. Un tetto di prezzo aiuta a controllare il budget. La scelta di una tariffa precisa serve a rispettare la promessa sui tempi di consegna.",
    "q": "Cosa succede se due tariffe hanno lo stesso prezzo minimo?",
    "answer": "Entrambe soddisfano la condizione. Se vuoi offrirne solo una, selezionala per nome. Verifica la scelta dopo un cambio di prezzo o denominazione."
  },
  "margin": {
    "title": "Ricalcolare la soglia per un pacco più grande",
    "text": "Ripeti il calcolo per la fascia di peso successiva. Con un margine del 40%, uno sconto del 10% e un obiettivo di 13 € dopo le spese, restano 30 centesimi per ogni euro in più di ordine. Un aumento di 3 € nella spedizione alza la soglia di 10 €. Arrotonda per eccesso solo il risultato finale.",
    "q": "Posso usare il prezzo di spedizione mostrato al checkout?",
    "answer": "Solo se riflette i costi reali. Il cliente risparmia la tariffa indicata. Il negozio paga il corriere, l’imballaggio e le altre spese legate all’ordine."
  },
  "welcome": {
    "title": "Simulare il passaggio da nuovo cliente a cliente abituale",
    "text": "Usa un profilo senza ordini e uno con acquisti precedenti. Controlla quale profilo viene riconosciuto al checkout. Passa da uno all’altro senza modificare il carrello e osserva se lo sconto scompare. In questo modo è più facile individuare un errore nelle condizioni. La tabella mostra il risultato previsto con 80 € di prodotti, il 10% di sconto e 4,90 € di spedizione standard.",
    "q": "Un nuovo iscritto alla newsletter è sempre un nuovo cliente?",
    "answer": "Anche chi acquista da tempo può iscriversi oggi. Decidi se premiare l’iscrizione o il primo acquisto e controlla i membri del segmento in Shopify."
  },
  "link": {
    "title": "Verificare il link in tre passaggi",
    "text": "Controlla che il clic apra la pagina corretta. Verifica che la variante scelta sia idonea. Confronta infine il totale con quello di una nuova sessione in cui inserisci il codice manualmente. Se funziona solo l’inserimento manuale, esamina l’indirizzo dopo i reindirizzamenti della piattaforma email. Controlla soprattutto la parte dopo il punto interrogativo.",
    "q": "Perché evitare un vero codice monouso in un esempio pubblico?",
    "answer": "Chiunque può copiare o inoltrare il link. In un invio individuale ogni link deve contenere il codice assegnato al destinatario. Usa un esempio fittizio nelle immagini pubbliche."
  },
  "bulk": {
    "title": "Se la creazione si ferma a 251 codici",
    "text": "Abbiamo provato quattro serie, due da 1.000 codici e altre due da 251 e 252. Siamo usciti dall’app durante la creazione dell’ultima. Alla riapertura Shopify aveva confermato 251 codici su 252. Copia ed esportazione erano ancora bloccate. Dopo l’attesa abbiamo ripreso la stessa serie. Il file finale conteneva 252 codici diversi. La tabella include un ordine simulato per ciascuna delle due serie grandi.",
    "q": "Perché 1.000 codici occupano una sola riga?",
    "answer": "La serie condivide date, destinatari e sconto. Apri la riga per vedere i singoli codici. Se due gruppi hanno importi o scadenze diversi, prepara due offerte.",
    "focus": {
      "title": "Quanti codici puoi ancora distribuire?",
      "body": [
        "Su 1.000 codici univoci ne hai inseriti 600 nei pacchi e inviati altri 150 via email. Il riepilogo mostra 120 utilizzi e 880 codici inutilizzati. Quante cartoline puoi stampare per la prossima fiera?",
        "**Al massimo 250.** Hai già assegnato 750 codici. Tra gli 880 inutilizzati ce ne sono 630 già ricevuti da persone che non li hanno ancora usati. Stampandoli tutti rischieresti di dare lo stesso codice a due persone. Solo la prima potrebbe usufruirne.",
        "Confronta l’[esportazione CSV completa](guide:csv) con entrambi gli elenchi di distribuzione usando il codice intero. Metti da parte le consegne dubbie e riserva i codici della fiera quando invii il file alla tipografia. Se in seguito qualcuno usa un codice ricevuto per email, il conteggio degli utilizzi cambia, ma le cartoline disponibili per la fiera restano le stesse."
      ]
    }
  },
  "csv": {
    "title": "Verificare che il file sia completo",
    "text": "Per ogni serie grande abbiamo scaricato il file prima dell’utilizzo, poi la serie completa e i due filtri di stato dopo l’utilizzo. Le due serie piccole hanno aggiunto un’esportazione completa ciascuna. Tutti e dieci i file dell’app erano in UTF-8 con il punto e virgola come separatore. Le colonne riportano codice, stato e numero di utilizzi. La demo usa dati fittizi. Per un invio reale usa il file dell’app.",
    "q": "Perché i dati finiscono in una sola colonna?",
    "answer": "Scegli l’importazione di testo delimitato. Seleziona UTF-8 e il separatore visibile nella prima riga. Imposta la colonna dei codici come testo e controlla una riga prima di salvare."
  },
  "products": {
    "title": "Quale subtotale attiva la spedizione gratuita?",
    "text": "Nella prova il prodotto incluso costava 60 € e l’accessorio escluso 24,90 €. Nonostante un totale di 84,90 €, mancavano ancora 20 € alla soglia di spedizione di 80 €. Aggiungendo una seconda unità idonea, la spedizione è diventata gratuita. Il codice applicava il 10% a partire da 60 €. Ecco i totali osservati con la spedizione espressa normalmente a 9,99 €.",
    "q": "Cosa cambia con la regola più restrittiva?",
    "answer": "Un solo articolo escluso blocca la spedizione gratuita anche se gli altri raggiungono la soglia. Nel test lo sconto sugli articoli idonei è rimasto."
  },
  "newsletter": {
    "title": "Quali iscritti hanno bisogno di un nuovo codice?",
    "text": "Su 500 iscrizioni trovi 20 duplicati. Restano 480 contatti, di cui 30 hanno già un codice valido per la campagna. Servono solo 450 nuove assegnazioni. Conserva identificativo interno, codice e data di invio nella piattaforma email. Il file dell’app non contiene i destinatari. Prova con due contatti prima di inviare la campagna completa.",
    "q": "Come gestisco un campo vuoto?",
    "answer": "Sospendi il singolo messaggio e verifica l’abbinamento. Un codice di riserva uguale per tutti nel modello potrebbe essere condiviso e vanificare la distribuzione individuale."
  },
  "customers": {
    "title": "Provare la selezione con due profili",
    "text": "Abbiamo usato due profili fittizi, prodotti per 60 € e 4,99 € di spedizione. Il cliente selezionato riceveva 7 € di sconto. Prima abbiamo scelto B, poi un segmento con il solo profilo A e infine siamo tornati a B. I prezzi al checkout sono cambiati ogni volta in base alla selezione. Non abbiamo dovuto completare alcun ordine.",
    "q": "Posso scegliere un cliente specifico con Free?",
    "answer": "Con Free i codici sono disponibili per tutti i clienti. Pro permette di limitarli a clienti, segmenti o mercati specifici. Inserire il nome del cliente nel codice non impedisce ad altri di usarlo."
  },
  "limits": {
    "title": "Una volta per codice o per persona?",
    "text": "Due clienti hanno lo stesso codice pubblico. Con un limite complessivo di uno, il primo ordine esaurisce l’offerta. Con un limite per cliente possono acquistare entrambi. In una serie ognuno riceve un codice diverso. Chi ne possiede due validi può usarli su ordini successivi. Prima di stampare decidi se limitare i biglietti, gli ordini o gli acquirenti.",
    "q": "Perché il codice viene rifiutato con il contatore a zero?",
    "answer": "L’ordine simulato aveva già bloccato il riutilizzo prima che il contatore cambiasse. Un altro codice della stessa serie funzionava ancora. Abbiamo aggiornato il riepilogo più tardi per confrontarlo con il file."
  },
  "creator": {
    "title": "Confrontare utilizzi e codici distribuiti",
    "text": "Una creator distribuisce 200 codici individuali e un altro partner 80. La prima ottiene 30 utilizzi, il secondo 20. Lei è in testa per volume, ma lui raggiunge il 25% dei codici distribuiti contro il 15% della prima. Il calcolo richiede il numero dei codici effettivamente consegnati. Per un codice pubblico questo dato spesso manca.",
    "q": "Posso calcolare la commissione direttamente dagli utilizzi?",
    "answer": "Verifica l’accordo. Un utilizzo non indica se in seguito l’ordine sia stato annullato o restituito. Controlla gli ordini validi prima di liquidare la commissione."
  },
  "schedule": {
    "title": "Far partire la seconda offerta appena finisce la prima",
    "text": "Usa l’ora locale del negozio. Imposta la fine della prima promozione prima di programmare la seconda. La fine è il primo istante in cui il vecchio codice deve smettere di funzionare. La tabella confronta due promozioni con codice singolo che si danno il cambio sabato alle 10. Un’offerta senza scadenza può sovrapporsi a una campagna prevista tra settimane.",
    "q": "Cosa devo controllare al cambio dell’ora?",
    "answer": "In autunno la stessa ora locale può ripetersi. Controlla lo scarto rispetto a UTC. In primavera può saltare un’ora. Scegli un orario senza ambiguità."
  },
  "debug": {
    "title": "Cosa rivela il totale da pagare",
    "text": "Prepara un carrello di controllo con 80 € di prodotti idonei e 4,90 € di spedizione standard, senza altre offerte. Il codice dovrebbe applicare il 10% e azzerare la spedizione standard. Il totale suggerisce quale vantaggio manca. Questi calcoli valgono per la configurazione indicata. Ricalcola i totali previsti se cambiano imposte, sconti o spedizione.",
    "q": "Quando conviene emettere un altro codice?",
    "answer": "Controlla se l’originale è stato salvato, utilizzato o programmato per più avanti. Cambiare nome non risolve una restrizione sui clienti o una soglia irraggiungibile.",
    "focus": {
      "title": "Che cosa rivela il totale da pagare?",
      "body": [
        "Con 80 € di articoli e 4,90 € di spedizione, un totale di 84,90 € indica che manca ogni vantaggio. A **76,90 €** gli 8 € di sconto sono già stati sottratti. Controlla il metodo di spedizione, la destinazione e la soglia per la spedizione gratuita.",
        "A **80 €**, in questo esempio è sparita solo la spesa di spedizione. Togli il codice. Se resta a zero, il negozio potrebbe offrire già la spedizione gratuita. Prova una tariffa a pagamento. Anche a 72 € verifica che entrambi i vantaggi scompaiano togliendo il codice.",
        "Per chiedere assistenza annota ora e fuso orario, importi inclusi ed esclusi, paese di consegna, nome esatto del servizio e totali prima e dopo. Oscura i dati personali e i codici ancora validi nelle schermate. Con più promozioni allega le [prove singole e combinate](guide:stack)."
      ]
    }
  },
  "stack": {
    "title": "Distinguere un conflitto da una restrizione sui clienti",
    "text": "Nel negozio di prova abbiamo configurato due sconti sull’ordine compatibili. Uno era riservato a un segmento. Il profilo idoneo vedeva un totale di 49,99 €. Passando al profilo escluso, Shopify ha tolto esattamente 5 € di sconto. L’offerta pubblica è rimasta attiva. Mantieni lo stesso carrello e cambia solo profilo prima di modificare le regole.",
    "q": "Posso aggiungere un secondo sconto sulla spedizione?",
    "answer": "Si applica un solo sconto sulla spedizione per ordine. Per aggiungere uno sconto sui prodotti, verifica che accetti tutte le categorie del codice combinato e che il codice consenta lo sconto aggiuntivo."
  }
};
export const hints = {
  "ifRejected": "Se Shopify rifiuta alcuni codici",
  "switchPlan": "Passaggio a Free",
  "ending": "Fine della promozione",
  "clock": "Con il cambio dell’ora, un orario può saltare o ripetersi. Controlla la differenza rispetto a UTC."
};
