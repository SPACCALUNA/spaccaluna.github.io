/* IN ARRIVO — Carabinieri Ausiliari (riserva volontaria)
   Previsti dal disegno di legge di bilancio 2027 (ottobre 2026): fino a 600 posti nel 2027
   e fino a 1.000 all'anno dal 2028, ferma volontaria di 12 mesi, under 27, licenza media.
   Il concorso non è ancora bandito e le prove non sono note: quando esce il bando
   si crea il capitolo vero (stato 'attivo', prova, composizione). */
SPC.concorso({
  id: 'carabinieri-ausiliari',
  stato: 'prossimamente',
  ordine: 50,
  visibile: false,                    // NASCOSTO finché non esce il bando: metti true (o togli la riga) per pubblicarlo
  titolo: 'Carabinieri Ausiliari',
  sottotitolo: 'Arma dei Carabinieri · 2027',
  sigla: 'Aus',
  colori: ['#2a3350', '#121729'],
  tema: 'carabinieri',              // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
  // dove compare nella home e come si filtra (vedi dati/categorie.js)
  categoria: 'forze-armate', sottocategoria: 'carabinieri',
  titoloStudio: 'licenza-media',            // licenza-media, diploma, laurea (titolo minimo richiesto)
  statoBando: 'atteso',               // aperto, atteso, chiuso (aggiornalo quando esce o scade il bando)
  scadenza: '',                     // data di scadenza delle domande, es. '2026-12-22' (facoltativa)
  ambito: 'nazionale',              // nazionale oppure regionale (allora scrivi anche regione: 'Lazio')
  ente: 'Arma dei Carabinieri',
  parole: 'carabiniere ausiliario ferma arma militare',   // parole in più per la ricerca
  linkUfficiale: 'https://www.carabinieri.it/concorsi/area-concorsi/concorsi-pubblici',
  messaggio: 'Tornano i Carabinieri Ausiliari: la legge di bilancio 2027, ancora in discussione in Parlamento, prevede fino a 600 posti nel 2027 e fino a 1.000 all\'anno dal 2028, con ferma volontaria di 12 mesi. Il bando non è ancora uscito: prepareremo il capitolo appena saranno note le prove. Nel frattempo puoi allenarti con il capitolo Allievi Carabinieri.'
});
