/* PROSSIMAMENTE — tessere dei concorsi non ancora disponibili.
   Quando un concorso è pronto: crea il suo file in dati/concorsi/ con stato 'attivo',
   aggiungilo a catalogo.js e togli (o lascia) la tessera qui sotto. */
SPC.concorso({
  id: 'prossimamente',
  stato: 'prossimamente',
  ordine: 99,
  visibile: false,          // non serve più: nella home ora ci sono le categorie «In arrivo» (dati/categorie.js)
  titolo: 'Prossimamente',
  sottotitolo: 'Nuovi concorsi in arrivo',
  sigla: '+',
  colori: ['#2b2e40', '#151723'],
  tema: 'neutro'               // motivo della tessera: carabinieri, gdf, pa, interno, ade, neutro
});
