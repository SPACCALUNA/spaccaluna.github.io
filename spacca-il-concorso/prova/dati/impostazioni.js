/* IMPOSTAZIONI dell'app — si cambiano qui, senza toccare il codice.

   emailSegnalazioni: indirizzo che riceve le segnalazioni di errori nelle domande.
     Se resta vuoto, il pulsante «Segnala un errore» permette solo di copiare il testo.

   urlDati: indirizzo della cartella online con versione.json e dati.json
     (creati da 5-prepara-dati-online.bat). L'app ci guarda a ogni avvio e,
     se trova domande più nuove, le scarica da sola: niente aggiornamento su Google Play.
     Se resta vuoto, l'app usa solo le domande che ha dentro.
     ATTENZIONE: va scritto PRIMA di creare l'AAB, altrimenti l'app pubblicata non lo conosce.

   linkStore: indirizzo dell'app su Google Play, messo nei messaggi di «Sfida un amico».

   firebase: progetto Firebase delle classifiche online (non è una password: serve all'app per trovarlo).
     Se lo togli (firebase: null) le classifiche spariscono dall'app.

   avviso: messaggio facoltativo in cima alla home (es. «Bando GdF uscito!»).
     Quello scritto in versione.json online ha la precedenza su questo.
     Formato: { id: 'bando-gdf-2026', testo: '...', concorso: 'id-del-concorso', scadenza: '2026-12-31' }
     concorso (dalla versione 1.3): mostra il pulsante «Allenati ora» che apre quel concorso dentro l'app.
     link/linkTesto: link a un sito esterno (meglio evitarlo: porta l'utente fuori dall'app).
     L'id serve a ricordare se l'utente l'ha chiuso: per un avviso nuovo usa un id nuovo. */
SPC.impostazioni({
  versioneApp: '1.3',
  emailSegnalazioni: 'spaccaluna.software@gmail.com',
  urlDati: 'https://spaccaluna.github.io/spacca-il-concorso/',
  linkStore: 'https://play.google.com/store/apps/details?id=it.spaccaluna.spaccailconcorso',
  firebase: null,   // versione di prova sul web: niente classifiche online
  avviso: { id: 'bando-gdf-1640b', testo: 'Uscito il bando GdF per 1.640 Allievi Finanzieri: domande entro il 2 gennaio, preselezione dal 21 gennaio. Allenati subito qui nell\'app!',
            concorso: 'gdf-allievi-finanzieri', scadenza: '2027-01-21' }
});
