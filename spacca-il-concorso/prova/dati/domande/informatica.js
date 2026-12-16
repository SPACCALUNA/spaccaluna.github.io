/* DOMANDE — Informatica
   Valgono per tutti i concorsi che hanno questa materia.
   Modello di una domanda (copia, incolla e cambia):

   {
     id: 'INF-0001',            // unico e per sempre: prefisso INF + numero progressivo
     testo: 'Testo della domanda',
     opzioni: ['Risposta A', 'Risposta B', 'Risposta C', 'Risposta D'],
     esatta: 0,                 // posizione della risposta giusta: 0 = prima, 1 = seconda...
     spiegazione: 'Perché la risposta è giusta (facoltativa ma consigliata)',
     argomento: 'sottoargomento',   // facoltativo
     livello: 1,                    // facoltativo: 1 facile, 2 media, 3 difficile
     concorsi: ['gdf-allievi-finanzieri'], // facoltativo: SOLO per questi concorsi
     ordineFisso: true              // facoltativo: non mescolare le opzioni (es. "tutte le precedenti")
   },

   Le opzioni vengono mescolate da sole a ogni quiz.
   Non cancellare mai una domanda già pubblicata cambiandone l'id:
   se è sbagliata, correggila tenendo lo stesso id. */
SPC.domande('informatica', [

  // ===== Blocco 1 (INF-0001 – INF-0050) =====
  {
    id: "INF-0001", argomento: "hardware", livello: 1,
    testo: "Che cos'è la CPU di un computer?",
    opzioni: ["Lo schermo del computer", "La memoria dove si salvano i file in modo permanente", "La scheda che collega il computer a Internet", "Il processore, che esegue le istruzioni dei programmi"],
    esatta: 3,
    spiegazione: "CPU significa Central Processing Unit, unità centrale di elaborazione: è il «cervello» che esegue i calcoli e le istruzioni."
  },
  {
    id: "INF-0002", argomento: "hardware", livello: 1,
    testo: "Quale memoria perde il suo contenuto quando si spegne il computer?",
    opzioni: ["La ROM", "La RAM", "La chiavetta USB", "Il disco SSD"],
    esatta: 1,
    spiegazione: "La RAM è una memoria volatile: contiene i programmi e i dati in uso e si svuota allo spegnimento. ROM, SSD e chiavette conservano i dati."
  },
  {
    id: "INF-0003", argomento: "hardware", livello: 2,
    testo: "Che cosa significa la sigla ROM?",
    opzioni: ["Random Open Memory, memoria ad accesso libero", "Read Only Memory, memoria di sola lettura", "Remote Online Memory, memoria in rete", "Rapid Output Module, modulo di uscita veloce"],
    esatta: 1,
    spiegazione: "La ROM (Read Only Memory) contiene dati scritti dal produttore, come le istruzioni di avvio, che normalmente non si modificano."
  },
  {
    id: "INF-0004", argomento: "hardware", livello: 1,
    testo: "Quale di questi dispositivi è una periferica di INPUT?",
    opzioni: ["Le casse audio", "La stampante", "La tastiera", "Il monitor"],
    esatta: 2,
    spiegazione: "Le periferiche di input servono a inserire dati nel computer (tastiera, mouse, microfono, scanner). Stampante, monitor e casse sono di output."
  },
  {
    id: "INF-0005", argomento: "hardware", livello: 1,
    testo: "Quale di questi dispositivi è una periferica di OUTPUT?",
    opzioni: ["Il microfono", "La stampante", "Lo scanner", "Il mouse"],
    esatta: 1,
    spiegazione: "La stampante porta fuori dal computer il risultato del lavoro, su carta. Mouse, scanner e microfono servono invece a inserire dati."
  },
  {
    id: "INF-0006", argomento: "hardware", livello: 2,
    testo: "Rispetto a un disco rigido tradizionale (HDD), un disco SSD:",
    opzioni: ["perde i dati quando si spegne il computer", "è più lento ma consuma meno", "è più veloce perché non ha parti meccaniche in movimento", "può essere letto solo una volta"],
    esatta: 2,
    spiegazione: "L'SSD usa memorie elettroniche (flash) invece di dischi che girano: è più veloce, silenzioso e resistente agli urti, e conserva i dati anche da spento."
  },
  {
    id: "INF-0007", argomento: "hardware", livello: 1,
    testo: "Che cos'è la scheda madre?",
    opzioni: ["Il programma che avvia il computer e controlla processore, memoria e altri componenti", "La scheda principale a cui sono collegati processore, memoria e altri componenti", "Un tipo di stampante", "La scheda della rete Wi-Fi"],
    esatta: 1,
    spiegazione: "La scheda madre (motherboard) è il circuito principale del computer: collega tra loro tutti i componenti."
  },
  {
    id: "INF-0008", argomento: "hardware", livello: 2,
    testo: "Un touchscreen è una periferica:",
    opzioni: ["di memoria", "sia di input sia di output", "solo di output", "solo di input"],
    esatta: 1,
    spiegazione: "Lo schermo tattile mostra le immagini (output) e allo stesso tempo riceve i comandi dati con le dita (input)."
  },
  {
    id: "INF-0009", argomento: "unità di misura", livello: 1,
    testo: "Quanti bit formano un byte?",
    opzioni: ["8", "4", "16", "10"],
    esatta: 0,
    spiegazione: "Un byte è formato da 8 bit. Il bit è l'unità più piccola di informazione e vale 0 oppure 1."
  },
  {
    id: "INF-0010", argomento: "unità di misura", livello: 1,
    testo: "Il bit può assumere i valori:",
    opzioni: ["da 1 a 8", "da 0 a 9", "solo 1", "0 e 1"],
    esatta: 3,
    spiegazione: "Bit sta per binary digit, cifra binaria: ha solo due valori possibili, 0 e 1."
  },
  {
    id: "INF-0011", argomento: "unità di misura", livello: 2,
    testo: "Quale di queste quantità di memoria è la più grande?",
    opzioni: ["1 gigabyte", "1 terabyte", "1 megabyte", "1 kilobyte"],
    esatta: 1,
    spiegazione: "L'ordine crescente è kilobyte, megabyte, gigabyte, terabyte: ogni unità vale circa mille volte la precedente."
  },
  {
    id: "INF-0012", argomento: "unità di misura", livello: 3,
    testo: "Quanto vale il numero binario 101 nel sistema decimale?",
    opzioni: ["3", "6", "101", "5"],
    esatta: 3,
    spiegazione: "101 in binario vale 1×4 + 0×2 + 1×1 = 5."
  },
  {
    id: "INF-0013", argomento: "unità di misura", livello: 2,
    testo: "Che cos'è un pixel?",
    opzioni: ["Il singolo punto che compone un'immagine digitale sullo schermo", "Un tipo di cavo", "Un programma di grafica", "Un'unità di misura della memoria"],
    esatta: 0,
    spiegazione: "Le immagini digitali sono formate da tanti piccoli punti colorati, i pixel: più pixel ci sono, più l'immagine è definita."
  },
  {
    id: "INF-0014", argomento: "software", livello: 1,
    testo: "Che cos'è un sistema operativo?",
    opzioni: ["Il programma di base che gestisce il computer e permette di usare gli altri programmi", "Un programma per scrivere testi", "Un virus informatico", "Il componente hardware che collega il processore alla memoria e alle periferiche del computer"],
    esatta: 0,
    spiegazione: "Il sistema operativo gestisce memoria, file, periferiche e programmi. Esempi: Windows, macOS, Linux, Android."
  },
  {
    id: "INF-0015", argomento: "software", livello: 1,
    testo: "Quale di questi è un sistema operativo per smartphone?",
    opzioni: ["Excel", "Word", "Android", "Chrome"],
    esatta: 2,
    spiegazione: "Android è il sistema operativo di molti smartphone. Excel e Word sono programmi per l'ufficio, Chrome è un browser."
  },
  {
    id: "INF-0016", argomento: "software", livello: 2,
    testo: "Che cosa si intende per software «open source»?",
    opzioni: ["Software installato in fabbrica sul computer", "Software di cui il codice sorgente è pubblico e può essere studiato e modificato", "Software che funziona solo online", "Software a pagamento senza licenza"],
    esatta: 1,
    spiegazione: "Open source significa «sorgente aperto»: il codice è pubblico. Un esempio famoso è il sistema operativo Linux."
  },
  {
    id: "INF-0017", argomento: "software", livello: 1,
    testo: "Che differenza c'è tra hardware e software?",
    opzioni: ["L'hardware sono i programmi, il software la parte fisica", "Sono la stessa cosa", "L'hardware è la parte fisica del computer, il software sono i programmi", "L'hardware è solo la tastiera"],
    esatta: 2,
    spiegazione: "Hardware è tutto ciò che si può toccare (processore, schermo, tastiera); software sono i programmi e i dati."
  },
  {
    id: "INF-0018", argomento: "software", livello: 2,
    testo: "Che cos'è un driver?",
    opzioni: ["Un programma che permette al sistema operativo di usare una periferica", "Un tipo di virus", "Un cavo speciale per collegare la stampante e lo scanner al computer", "Un programma per guidare l'auto"],
    esatta: 0,
    spiegazione: "Il driver fa da «interprete» tra il sistema operativo e un dispositivo, per esempio una stampante o una scheda video."
  },
  {
    id: "INF-0019", argomento: "programmi per ufficio", livello: 1,
    testo: "Quale programma è un foglio di calcolo?",
    opzioni: ["PowerPoint", "Outlook", "Excel", "Word"],
    esatta: 2,
    spiegazione: "Excel organizza i dati in righe e colonne e fa calcoli con le formule. Word è per i testi, PowerPoint per le presentazioni, Outlook per la posta."
  },
  {
    id: "INF-0020", argomento: "programmi per ufficio", livello: 1,
    testo: "In un foglio di calcolo, come si chiama l'incrocio tra una riga e una colonna?",
    opzioni: ["Pagina", "Diapositiva", "Casella di testo", "Cella"],
    esatta: 3,
    spiegazione: "Ogni cella ha un indirizzo formato dalla lettera della colonna e dal numero della riga, per esempio B3."
  },
  {
    id: "INF-0021", argomento: "programmi per ufficio", livello: 2,
    testo: "In Excel, con quale simbolo deve iniziare una formula?",
    opzioni: ["#", "?", "@", "="],
    esatta: 3,
    spiegazione: "Le formule iniziano con il segno uguale, per esempio =A1+B1 oppure =SOMMA(A1:A10)."
  },
  {
    id: "INF-0022", argomento: "programmi per ufficio", livello: 2,
    testo: "In Excel in italiano, che cosa calcola la formula =SOMMA(A1:A5)?",
    opzioni: ["La media dei valori da A1 ad A5", "Il numero di celle piene da A1 ad A5", "La somma dei valori dalla cella A1 alla cella A5", "La somma delle sole celle A1 e A5"],
    esatta: 2,
    spiegazione: "I due punti indicano un intervallo: A1:A5 comprende A1, A2, A3, A4 e A5."
  },
  {
    id: "INF-0023", argomento: "programmi per ufficio", livello: 1,
    testo: "Quale programma si usa per creare presentazioni a diapositive?",
    opzioni: ["Blocco note", "Excel", "Paint", "PowerPoint"],
    esatta: 3,
    spiegazione: "PowerPoint (come Google Presentazioni o Impress di LibreOffice) serve a preparare presentazioni fatte di slide."
  },
  {
    id: "INF-0024", argomento: "scorciatoie", livello: 1,
    testo: "In Windows, quale combinazione di tasti serve a COPIARE un elemento selezionato?",
    opzioni: ["Ctrl + C", "Ctrl + Z", "Ctrl + V", "Ctrl + X"],
    esatta: 0,
    spiegazione: "Ctrl + C copia, Ctrl + V incolla, Ctrl + X taglia, Ctrl + Z annulla l'ultima operazione."
  },
  {
    id: "INF-0025", argomento: "scorciatoie", livello: 1,
    testo: "In Windows, quale combinazione di tasti serve a INCOLLARE?",
    opzioni: ["Ctrl + C", "Ctrl + P", "Ctrl + V", "Ctrl + I"],
    esatta: 2,
    spiegazione: "Ctrl + V incolla ciò che è stato copiato o tagliato. Ctrl + P di solito avvia la stampa."
  },
  {
    id: "INF-0026", argomento: "scorciatoie", livello: 2,
    testo: "Che cosa fa di solito la combinazione Ctrl + Z?",
    opzioni: ["Chiude il programma", "Salva il file", "Annulla l'ultima operazione", "Seleziona tutto"],
    esatta: 2,
    spiegazione: "Ctrl + Z annulla l'ultima azione. Per salvare si usa Ctrl + S, per selezionare tutto Ctrl + A."
  },
  {
    id: "INF-0027", argomento: "scorciatoie", livello: 2,
    testo: "Che differenza c'è tra «Taglia» e «Copia»?",
    opzioni: ["Copia cancella l'elemento, Taglia lo duplica", "Sono la stessa cosa", "Taglia sposta l'elemento togliendolo dalla posizione di partenza, Copia lo duplica", "Taglia funziona solo con le immagini"],
    esatta: 2,
    spiegazione: "Con Taglia (Ctrl + X) l'elemento sparisce dal punto di partenza e ricompare dove lo incolli; con Copia (Ctrl + C) resta anche l'originale."
  },
  {
    id: "INF-0028", argomento: "file", livello: 1,
    testo: "Quale estensione indica un documento PDF?",
    opzioni: [".pdf", ".jpg", ".exe", ".mp3"],
    esatta: 0,
    spiegazione: ".pdf è il formato dei documenti «portatili», che si vedono uguali su ogni dispositivo. .jpg è un'immagine, .mp3 un audio, .exe un programma per Windows."
  },
  {
    id: "INF-0029", argomento: "file", livello: 1,
    testo: "Un file con estensione .jpg è di solito:",
    opzioni: ["un programma", "un'immagine", "un brano musicale", "un foglio di calcolo"],
    esatta: 1,
    spiegazione: "JPG (o JPEG) è uno dei formati più usati per le fotografie."
  },
  {
    id: "INF-0030", argomento: "file", livello: 2,
    testo: "Quale estensione indica di solito un file compresso?",
    opzioni: [".docx", ".txt", ".png", ".zip"],
    esatta: 3,
    spiegazione: "Un file .zip contiene uno o più file compressi, cioè ridotti di dimensione. .docx è un documento di Word, .png un'immagine, .txt un testo semplice."
  },
  {
    id: "INF-0031", argomento: "file", livello: 2,
    testo: "Un file con estensione .xlsx è stato creato di solito con:",
    opzioni: ["PowerPoint", "Paint", "Excel", "Word"],
    esatta: 2,
    spiegazione: ".xlsx è il formato dei fogli di calcolo di Excel; .docx è quello di Word e .pptx quello di PowerPoint."
  },
  {
    id: "INF-0032", argomento: "internet", livello: 1,
    testo: "Che cos'è un browser?",
    opzioni: ["Un programma per navigare sui siti web", "Un cavo di rete", "Un tipo di virus", "Un motore di ricerca"],
    esatta: 0,
    spiegazione: "Chrome, Firefox, Edge e Safari sono browser. Google invece è un motore di ricerca, che si usa dentro il browser."
  },
  {
    id: "INF-0033", argomento: "internet", livello: 1,
    testo: "In un indirizzo email, che cosa separa il nome dell'utente dal dominio?",
    opzioni: ["Il simbolo @", "Il simbolo #", "Il punto", "La barra /"],
    esatta: 0,
    spiegazione: "In mario.rossi@esempio.it, prima della chiocciola (@) c'è il nome dell'utente, dopo c'è il dominio del servizio di posta."
  },
  {
    id: "INF-0034", argomento: "internet", livello: 2,
    testo: "Che cosa indica la sigla HTTPS all'inizio di un indirizzo web?",
    opzioni: ["Che il sito è registrato in Italia e rispetta le norme europee", "Che la comunicazione con il sito è cifrata e quindi più sicura", "Che il sito non usa immagini", "Che il sito è gratuito"],
    esatta: 1,
    spiegazione: "La S finale sta per «secure»: i dati scambiati tra il browser e il sito sono protetti con la crittografia."
  },
  {
    id: "INF-0035", argomento: "internet", livello: 2,
    testo: "Che cos'è un indirizzo IP?",
    opzioni: ["Un tipo di cavo", "La password del Wi-Fi", "Il nome con cui un sito internet viene digitato nella barra degli indirizzi", "Un numero che identifica un dispositivo collegato a una rete"],
    esatta: 3,
    spiegazione: "Ogni dispositivo connesso a Internet ha un indirizzo IP, che serve a far arrivare i dati al destinatario giusto."
  },
  {
    id: "INF-0036", argomento: "internet", livello: 2,
    testo: "A che cosa serve un router?",
    opzioni: ["A raffreddare il computer", "A stampare documenti", "A collegare tra loro reti diverse, per esempio la rete di casa e Internet", "A salvare i file in modo permanente e condividerli con gli altri computer di casa"],
    esatta: 2,
    spiegazione: "Il router smista i dati tra la rete locale e Internet; spesso crea anche la rete Wi-Fi di casa."
  },
  {
    id: "INF-0037", argomento: "internet", livello: 2,
    testo: "Che cos'è una rete LAN?",
    opzioni: ["Una rete locale, per esempio quella di una casa o di un ufficio", "Una rete mondiale che collega tra loro i computer di Paesi diversi", "Un programma di posta", "Un tipo di cavo elettrico"],
    esatta: 0,
    spiegazione: "LAN significa Local Area Network: collega dispositivi vicini tra loro. Una rete che copre aree molto grandi si chiama WAN."
  },
  {
    id: "INF-0038", argomento: "internet", livello: 2,
    testo: "Quando si invia un'email, a che cosa serve il campo «Ccn»?",
    opzioni: ["A rispondere al mittente", "A inviare una copia visibile a tutti", "A inviare una copia a destinatari che gli altri non vedono", "A inviare l'email più tardi"],
    esatta: 2,
    spiegazione: "Ccn significa copia conoscenza nascosta: gli indirizzi inseriti lì non sono visibili agli altri destinatari. In «Cc» invece sono visibili."
  },
  {
    id: "INF-0039", argomento: "internet", livello: 2,
    testo: "Che cos'è il «cloud» in informatica?",
    opzioni: ["Un servizio che conserva dati e programmi su server raggiungibili via Internet", "Un virus che si diffonde con il Wi-Fi", "Un tipo di stampante", "Una memoria interna del telefono in cui vengono salvate le foto e le app scaricate"],
    esatta: 0,
    spiegazione: "Con il cloud i file non stanno solo sul tuo dispositivo ma su server remoti, e li puoi aprire da più dispositivi."
  },
  {
    id: "INF-0040", argomento: "internet", livello: 1,
    testo: "Quale di queste tecnologie permette di collegare dispositivi vicini senza fili, per esempio cuffie e telefono?",
    opzioni: ["USB", "Ethernet", "HDMI", "Bluetooth"],
    esatta: 3,
    spiegazione: "Il Bluetooth collega dispositivi a breve distanza senza cavi. USB, HDMI ed Ethernet usano invece un cavo."
  },
  {
    id: "INF-0041", argomento: "sicurezza", livello: 1,
    testo: "Che cos'è il phishing?",
    opzioni: ["Un tentativo di truffa per rubare password o dati con messaggi che sembrano veri", "Un tipo di stampante", "Una tecnica per velocizzare la connessione a Internet filtrando i pacchetti di dati", "Un programma per pulire il computer"],
    esatta: 0,
    spiegazione: "Con il phishing i truffatori si fingono banche, poste o altri enti e chiedono di cliccare su un link o di inserire i propri dati."
  },
  {
    id: "INF-0042", argomento: "sicurezza", livello: 1,
    testo: "Che cos'è un malware?",
    opzioni: ["Un programma antivirus gratuito che si installa insieme al sistema operativo", "Un componente della scheda madre", "Un programma creato per danneggiare un dispositivo o rubarne i dati", "Un browser"],
    esatta: 2,
    spiegazione: "Malware è il nome generico dei programmi dannosi: virus, trojan, ransomware, spyware e simili."
  },
  {
    id: "INF-0043", argomento: "sicurezza", livello: 2,
    testo: "Che cosa fa un ransomware?",
    opzioni: ["Blocca o cifra i file e chiede un riscatto per renderli di nuovo utilizzabili", "Mostra solo pubblicità", "Velocizza il computer", "Esegue di nascosto il backup dei file su un server esterno, per poterli recuperare in caso di guasto"],
    esatta: 0,
    spiegazione: "Ransom in inglese significa riscatto: questo tipo di malware «sequestra» i dati e chiede denaro per liberarli."
  },
  {
    id: "INF-0044", argomento: "sicurezza", livello: 1,
    testo: "Che cos'è un backup?",
    opzioni: ["Una copia di sicurezza dei dati", "Un tipo di password", "Un aggiornamento del sistema operativo", "Un virus"],
    esatta: 0,
    spiegazione: "Il backup è una copia dei file su un altro supporto o nel cloud, per recuperarli in caso di guasto, furto o attacco."
  },
  {
    id: "INF-0045", argomento: "sicurezza", livello: 2,
    testo: "A che cosa serve un firewall?",
    opzioni: ["A comprimere i file più pesanti prima di inviarli in rete, per ridurre i tempi", "A controllare il traffico di rete e bloccare le connessioni non autorizzate", "A stampare più velocemente", "A raffreddare il processore"],
    esatta: 1,
    spiegazione: "Il firewall è una «barriera» tra il computer e la rete: lascia passare il traffico permesso e blocca quello sospetto."
  },
  {
    id: "INF-0046", argomento: "sicurezza", livello: 2,
    testo: "Quale di queste password è la più sicura?",
    opzioni: ["password", "12345678", "mariorossi", "T7!rq#Lm2v"],
    esatta: 3,
    spiegazione: "Una password sicura è lunga e mescola lettere maiuscole e minuscole, numeri e simboli. Parole comuni, sequenze e nomi si indovinano facilmente."
  },
  {
    id: "INF-0047", argomento: "sicurezza", livello: 2,
    testo: "Che cosa si intende per «autenticazione a due fattori»?",
    opzioni: ["L'accesso con due prove diverse, per esempio password e codice ricevuto sul telefono", "L'accesso da due computer contemporaneamente", "La ripetizione della password due volte", "L'uso di due password uguali"],
    esatta: 0,
    spiegazione: "Oltre alla password serve un secondo elemento, come un codice via SMS o un'app: anche se qualcuno ruba la password, da solo non può entrare."
  },
  {
    id: "INF-0048", argomento: "servizi digitali", livello: 1,
    testo: "Che cos'è lo SPID?",
    opzioni: ["Un servizio di posta elettronica pubblico, gestito dai Comuni, per ricevere le comunicazioni ufficiali e i certificati", "Una rete Wi-Fi pubblica", "Un programma antivirus", "Il Sistema Pubblico di Identità Digitale, per accedere ai servizi online della pubblica amministrazione"],
    esatta: 3,
    spiegazione: "Con lo SPID si accede con un'unica identità digitale ai servizi online di enti pubblici e privati aderenti."
  },
  {
    id: "INF-0049", argomento: "servizi digitali", livello: 2,
    testo: "Che cos'è la PEC?",
    opzioni: ["La posta elettronica certificata, che ha lo stesso valore legale di una raccomandata con ricevuta di ritorno", "Un servizio di posta elettronica gratuito per i dipendenti pubblici, che non permette di inviare allegati a indirizzi esterni", "Un programma per creare PDF", "Un codice per lo SPID"],
    esatta: 0,
    spiegazione: "La PEC certifica l'invio e la consegna del messaggio. Molti bandi di concorso la usano per le comunicazioni ufficiali."
  },
  {
    id: "INF-0050", argomento: "servizi digitali", livello: 2,
    testo: "Che cos'è un motore di ricerca?",
    opzioni: ["Un tipo di browser", "Un servizio che trova pagine web a partire dalle parole cercate", "Il processore del computer", "Un programma per scaricare file"],
    esatta: 1,
    spiegazione: "Google e Bing sono motori di ricerca: indicizzano le pagine web e mostrano quelle legate alle parole inserite."
  },

  // ===== Blocco 2 (INF-0051 – INF-0109) =====
  {
    id: "INF-0051", argomento: "hardware", livello: 1,
    testo: "Quale componente del computer conserva i dati anche a computer spento?",
    opzioni: ["La scheda audio", "La cache del processore", "Il disco rigido o l'SSD", "La memoria RAM"],
    esatta: 2,
    spiegazione: "Dischi rigidi e SSD sono memorie di massa permanenti. La RAM e la cache si svuotano quando manca la corrente."
  },
  {
    id: "INF-0052", argomento: "hardware", livello: 2,
    testo: "Che cos'è la memoria cache?",
    opzioni: ["Una memoria piccola e velocissima vicina al processore", "Un disco esterno usato per conservare i backup", "Una cartella del cestino", "Una memoria che si trova su un server su internet"],
    esatta: 0,
    spiegazione: "La cache tiene a portata di mano i dati usati più spesso dal processore, per lavorare più in fretta."
  },
  {
    id: "INF-0053", argomento: "hardware", livello: 2,
    testo: "Che cosa indica la frequenza di un processore, espressa in gigahertz (GHz)?",
    opzioni: ["Il numero di cicli di lavoro che esegue al secondo", "La quantità di memoria RAM che il processore contiene", "La velocità massima della connessione internet", "La grandezza dello schermo"],
    esatta: 0,
    spiegazione: "Un processore a 3 GHz compie circa 3 miliardi di cicli al secondo: a parità di architettura, più è alta, più è veloce."
  },
  {
    id: "INF-0054", argomento: "hardware", livello: 2,
    testo: "Che cos'è la GPU di un computer?",
    opzioni: ["La memoria permanente che conserva i file", "La batteria del portatile", "Il programma che gestisce la posta elettronica", "Il processore grafico, che elabora immagini e video"],
    esatta: 3,
    spiegazione: "La GPU (Graphics Processing Unit) si occupa della grafica; si trova nella scheda video o integrata nel processore."
  },
  {
    id: "INF-0055", argomento: "hardware", livello: 1,
    testo: "Quale di queste è una porta usata per collegare chiavette e periferiche?",
    opzioni: ["CPU", "RAM", "BIOS", "USB"],
    esatta: 3,
    spiegazione: "La porta USB collega mouse, tastiere, chiavette, stampanti e molto altro. RAM e CPU sono componenti interni, il BIOS è un programma."
  },
  {
    id: "INF-0056", argomento: "hardware", livello: 2,
    testo: "Una stampante multifunzione di solito permette di:",
    opzioni: ["collegarsi a internet anche senza un router", "stampare, fotocopiare e scansionare", "solo stampare, ma in bianco e nero", "solo scansionare fotografie"],
    esatta: 1,
    spiegazione: "Le multifunzione riuniscono in un solo apparecchio stampante, scanner e fotocopiatrice, spesso anche fax."
  },
  {
    id: "INF-0057", argomento: "hardware", livello: 2,
    testo: "Uno scanner è una periferica:",
    opzioni: ["di output, perché stampa i documenti su carta", "di memoria, perché conserva i file anche da spento", "di input, perché trasforma un foglio in un file digitale", "di rete, perché collega a internet"],
    esatta: 2,
    spiegazione: "Lo scanner porta dati dentro il computer: per questo è una periferica di input, come mouse e tastiera."
  },
  {
    id: "INF-0058", argomento: "hardware", livello: 3,
    testo: "Che cos'è il BIOS (o UEFI) di un computer?",
    opzioni: ["Il programma di base che avvia il computer prima del sistema operativo", "Una cartella di sistema di Windows con i file nascosti", "Il cavo che collega il monitor", "Un antivirus preinstallato che si avvia con il computer"],
    esatta: 0,
    spiegazione: "All'accensione il BIOS o UEFI controlla l'hardware e poi avvia il sistema operativo."
  },
  {
    id: "INF-0059", argomento: "hardware", livello: 1,
    testo: "Che cosa indica la sigla HD, Full HD o 4K riferita a un monitor?",
    opzioni: ["Il consumo elettrico del monitor in un'ora", "Il peso del monitor", "La marca del produttore del pannello dello schermo", "La risoluzione, cioè quanti pixel mostra lo schermo"],
    esatta: 3,
    spiegazione: "Più pixel significano immagini più definite: un monitor Full HD ha 1920 × 1080 pixel, uno 4K circa quattro volte tanto."
  },
  {
    id: "INF-0060", argomento: "unità di misura", livello: 1,
    testo: "Quanti byte ci sono, approssimativamente, in un kilobyte?",
    opzioni: ["Circa 1.000.000", "Circa 1.000", "8", "Circa 100"],
    esatta: 1,
    spiegazione: "Un kilobyte vale circa mille byte (esattamente 1.024 nel conteggio binario)."
  },
  {
    id: "INF-0061", argomento: "unità di misura", livello: 2,
    testo: "Qual è l'ordine corretto delle unità di memoria, dalla più piccola alla più grande?",
    opzioni: ["Gigabyte, kilobyte, terabyte, megabyte", "Terabyte, gigabyte, megabyte, kilobyte", "Megabyte, kilobyte, gigabyte, terabyte", "Kilobyte, megabyte, gigabyte, terabyte"],
    esatta: 3,
    spiegazione: "Ogni unità vale circa mille volte la precedente: KB, MB, GB, TB."
  },
  {
    id: "INF-0062", argomento: "unità di misura", livello: 2,
    testo: "La velocità di una connessione internet si misura di solito in:",
    opzioni: ["Megabyte di RAM", "Megabit al secondo (Mbit/s)", "Gigahertz (GHz) del modem", "Pixel per pollice"],
    esatta: 1,
    spiegazione: "Le offerte internet indicano i megabit al secondo. I gigahertz misurano la frequenza del processore."
  },
  {
    id: "INF-0063", argomento: "unità di misura", livello: 3,
    testo: "Quanto vale il numero decimale 8 in sistema binario?",
    opzioni: ["1010", "111", "100", "1000"],
    esatta: 3,
    spiegazione: "In binario 8 = 1·2³ + 0·2² + 0·2¹ + 0·2⁰, cioè 1000. Il numero 111 vale 7, 1010 vale 10, 100 vale 4."
  },
  {
    id: "INF-0064", argomento: "unità di misura", livello: 2,
    testo: "Quanti valori diversi si possono rappresentare con un byte (8 bit)?",
    opzioni: ["8", "16", "1.024", "256"],
    esatta: 3,
    spiegazione: "Ogni bit raddoppia le possibilità: 2 elevato all'ottava fa 256 combinazioni, da 0 a 255."
  },
  {
    id: "INF-0065", argomento: "software", livello: 1,
    testo: "Quale di questi è un sistema operativo per computer?",
    opzioni: ["Linux", "Photoshop", "Excel", "Chrome"],
    esatta: 0,
    spiegazione: "Linux, come Windows e macOS, è un sistema operativo. Excel è un foglio di calcolo, Chrome un browser, Photoshop un programma di grafica."
  },
  {
    id: "INF-0066", argomento: "software", livello: 1,
    testo: "Quale di questi è un sistema operativo prodotto da Apple per i computer Mac?",
    opzioni: ["Android", "Ubuntu", "macOS", "Windows"],
    esatta: 2,
    spiegazione: "macOS è il sistema dei Mac. Android è di Google, Windows di Microsoft, Ubuntu è una distribuzione di Linux."
  },
  {
    id: "INF-0067", argomento: "software", livello: 2,
    testo: "Che cosa si intende per «aggiornamento» di un programma?",
    opzioni: ["La copia del programma su una chiavetta USB", "Una nuova versione che corregge errori o aggiunge funzioni", "La cancellazione definitiva del programma dal disco", "Il salvataggio di un documento"],
    esatta: 1,
    spiegazione: "Gli aggiornamenti correggono difetti, chiudono falle di sicurezza e a volte aggiungono funzioni: conviene installarli."
  },
  {
    id: "INF-0068", argomento: "software", livello: 2,
    testo: "Che cos'è un'applicazione «freeware»?",
    opzioni: ["Un programma che si può usare gratis", "Un programma con il codice sempre aperto", "Un programma che si paga a rate", "Un programma che funziona solo senza internet"],
    esatta: 0,
    spiegazione: "Freeware significa gratuito; non vuol dire per forza che il codice sia aperto, come nell'open source."
  },
  {
    id: "INF-0069", argomento: "software", livello: 2,
    testo: "In un sistema operativo, a che cosa serve il «cestino»?",
    opzioni: ["A stampare i documenti", "A proteggere il computer dai virus scaricati da internet", "A comprimere i file per occupare meno spazio sul disco", "A tenere i file eliminati, che si possono ancora recuperare"],
    esatta: 3,
    spiegazione: "I file eliminati finiscono nel cestino: finché non lo si svuota si possono ripristinare."
  },
  {
    id: "INF-0070", argomento: "software", livello: 2,
    testo: "Che cosa fa la funzione «Gestione attività» di Windows (Ctrl + Maiusc + Esc)?",
    opzioni: ["Cancella tutti i file temporanei e svuota il cestino", "Crea un nuovo utente con i permessi di amministratore", "Mostra i programmi aperti e permette di chiudere quelli bloccati", "Apre il browser"],
    esatta: 2,
    spiegazione: "Da Gestione attività si vedono programmi e processi in esecuzione e si può terminare un'applicazione che non risponde."
  },
  {
    id: "INF-0071", argomento: "programmi per ufficio", livello: 1,
    testo: "Quale programma si usa di solito per scrivere una lettera?",
    opzioni: ["Un foglio di calcolo, come Excel o Calc", "Un browser, come Firefox", "Un programma di posta elettronica, come Outlook", "Un programma di videoscrittura, come Word"],
    esatta: 3,
    spiegazione: "Word e LibreOffice Writer sono programmi di videoscrittura, pensati per lettere e documenti di testo."
  },
  {
    id: "INF-0072", argomento: "programmi per ufficio", livello: 2,
    testo: "In un programma di videoscrittura, che cosa fa il comando «Giustifica»?",
    opzioni: ["Mette in grassetto il testo selezionato", "Allinea il testo sia a sinistra sia a destra", "Controlla l'ortografia e la grammatica", "Conta le parole"],
    esatta: 1,
    spiegazione: "Con il testo giustificato le righe sono allineate su entrambi i margini, come nei libri e nei giornali."
  },
  {
    id: "INF-0073", argomento: "programmi per ufficio", livello: 1,
    testo: "Quale combinazione di tasti mette in grassetto il testo selezionato in Word in italiano?",
    opzioni: ["Ctrl + P", "Ctrl + I", "Ctrl + G", "Ctrl + S"],
    esatta: 2,
    spiegazione: "Nella versione italiana Ctrl + G applica il grassetto, Ctrl + I il corsivo, Ctrl + S la sottolineatura; Ctrl + P apre la stampa."
  },
  {
    id: "INF-0074", argomento: "programmi per ufficio", livello: 2,
    testo: "In Excel in italiano, quale formula calcola la media dei valori da B1 a B10?",
    opzioni: ["=CONTA(B1:B10)", "=SOMMA(B1:B10)", "=MAX(B1:B10)", "=MEDIA(B1:B10)"],
    esatta: 3,
    spiegazione: "MEDIA calcola la media aritmetica. SOMMA addiziona, MAX trova il valore più alto, CONTA conta le celle con numeri."
  },
  {
    id: "INF-0075", argomento: "programmi per ufficio", livello: 2,
    testo: "In Excel in italiano, che cosa restituisce la funzione =MAX(A1:A20)?",
    opzioni: ["Il numero di celle piene dell'intervallo", "Il valore più alto dell'intervallo", "La somma dei valori", "Il valore più basso dell'intervallo"],
    esatta: 1,
    spiegazione: "MAX trova il valore massimo; per il minimo si usa MIN."
  },
  {
    id: "INF-0076", argomento: "programmi per ufficio", livello: 3,
    testo: "In Excel, che cosa indica il simbolo $ in un riferimento come $A$1?",
    opzioni: ["Una cella protetta da password contro le modifiche", "Un riferimento assoluto, che non cambia quando si copia la formula", "Una cella vuota", "Un valore espresso in dollari invece che in euro"],
    esatta: 1,
    spiegazione: "Il dollaro blocca la colonna e la riga: copiando la formula, $A$1 resta sempre A1."
  },
  {
    id: "INF-0077", argomento: "programmi per ufficio", livello: 2,
    testo: "In un foglio di calcolo, come si chiama la riga di celle identificata da un numero?",
    opzioni: ["Foglio", "Colonna", "Riga", "Intervallo"],
    esatta: 2,
    spiegazione: "Le righe sono numerate (1, 2, 3...), le colonne sono indicate con lettere (A, B, C...)."
  },
  {
    id: "INF-0078", argomento: "programmi per ufficio", livello: 2,
    testo: "Quale programma di questi fa parte di un pacchetto per ufficio gratuito e open source?",
    opzioni: ["Adobe Acrobat Pro", "LibreOffice Writer", "Microsoft Word", "Microsoft Access"],
    esatta: 1,
    spiegazione: "LibreOffice è una suite gratuita e open source, alternativa a Microsoft Office."
  },
  {
    id: "INF-0079", argomento: "scorciatoie", livello: 1,
    testo: "In Windows, quale combinazione di tasti serve a TAGLIARE un elemento selezionato?",
    opzioni: ["Ctrl + Z", "Ctrl + C", "Ctrl + X", "Ctrl + V"],
    esatta: 2,
    spiegazione: "Ctrl + X taglia, Ctrl + C copia, Ctrl + V incolla, Ctrl + Z annulla."
  },
  {
    id: "INF-0080", argomento: "scorciatoie", livello: 1,
    testo: "In Esplora file di Windows, quale combinazione di tasti seleziona tutti i file di una cartella?",
    opzioni: ["Ctrl + A", "Ctrl + N", "Ctrl + T", "Ctrl + Q"],
    esatta: 0,
    spiegazione: "Ctrl + A sta per «All», cioè tutto: seleziona tutti gli elementi della cartella aperta."
  },
  {
    id: "INF-0081", argomento: "scorciatoie", livello: 2,
    testo: "In Windows, che cosa fa la combinazione Alt + Tab?",
    opzioni: ["Apre il cestino", "Spegne il computer senza chiudere i programmi", "Cattura un'immagine dello schermo intero", "Passa da una finestra aperta all'altra"],
    esatta: 3,
    spiegazione: "Tenendo premuto Alt e premendo Tab si scorrono le finestre aperte e si sceglie quella da usare."
  },
  {
    id: "INF-0082", argomento: "scorciatoie", livello: 2,
    testo: "In Windows, che cosa fa di solito la combinazione Alt + F4?",
    opzioni: ["Apre un nuovo documento vuoto nel programma", "Copia il testo", "Chiude la finestra o il programma attivo", "Aumenta il volume"],
    esatta: 2,
    spiegazione: "Alt + F4 chiude la finestra in primo piano; sul desktop apre il menu per spegnere il computer."
  },
  {
    id: "INF-0083", argomento: "scorciatoie", livello: 2,
    testo: "Quale tasto si usa in Windows per aprire il menu Start?",
    opzioni: ["Il tasto con il logo di Windows", "Il tasto Esc in alto a sinistra", "Il tasto Fine", "Il tasto F1 della guida in linea"],
    esatta: 0,
    spiegazione: "Il tasto Windows apre il menu Start. F1 apre di solito la guida."
  },
  {
    id: "INF-0084", argomento: "file", livello: 1,
    testo: "Un file con estensione .mp3 contiene di solito:",
    opzioni: ["Un programma da installare", "Un foglio di calcolo", "Un documento di testo", "Audio, per esempio musica"],
    esatta: 3,
    spiegazione: "L'MP3 è un formato audio compresso. I video usano formati come .mp4."
  },
  {
    id: "INF-0085", argomento: "file", livello: 1,
    testo: "Un file con estensione .docx è stato creato di solito con:",
    opzioni: ["Microsoft Word", "Microsoft PowerPoint", "Microsoft Excel", "Paint"],
    esatta: 0,
    spiegazione: "DOCX è il formato dei documenti di Word; .xlsx è di Excel, .pptx di PowerPoint."
  },
  {
    id: "INF-0086", argomento: "file", livello: 2,
    testo: "Un file con estensione .exe in Windows è di solito:",
    opzioni: ["Un'immagine compressa da visualizzare", "Un documento PDF che si può solo leggere", "Un file audio", "Un programma che si può eseguire"],
    esatta: 3,
    spiegazione: "I file .exe avviano programmi: vanno aperti solo se arrivano da fonti affidabili, perché potrebbero contenere virus."
  },
  {
    id: "INF-0087", argomento: "file", livello: 2,
    testo: "Che cos'è una cartella (directory) in un computer?",
    opzioni: ["Un contenitore che raccoglie file e altre cartelle", "Un programma di scrittura", "Una parte della RAM riservata al sistema", "Un tipo di virus che si copia nei file"],
    esatta: 0,
    spiegazione: "Le cartelle servono a organizzare i file in modo ordinato, anche una dentro l'altra."
  },
  {
    id: "INF-0088", argomento: "file", livello: 2,
    testo: "Quale di questi formati si usa di solito per un video?",
    opzioni: [".csv", ".mp3", ".mp4", ".txt"],
    esatta: 2,
    spiegazione: "MP4 è un formato video molto diffuso. TXT è testo semplice, CSV una tabella di testo, MP3 audio."
  },
  {
    id: "INF-0089", argomento: "file", livello: 3,
    testo: "Che cos'è un file in formato .csv?",
    opzioni: ["Un programma eseguibile che installa altri file sul computer", "Un'immagine compressa con perdita di qualità", "Un video ad alta definizione", "Un file di testo con valori separati da virgole o punti e virgola"],
    esatta: 3,
    spiegazione: "Il CSV contiene dati in forma di tabella semplice ed è leggibile da Excel e da molti altri programmi."
  },
  {
    id: "INF-0090", argomento: "internet", livello: 1,
    testo: "Quale di questi è un browser?",
    opzioni: ["Microsoft Excel", "Adobe Reader", "Windows", "Mozilla Firefox"],
    esatta: 3,
    spiegazione: "Firefox, Chrome, Edge e Safari sono browser, cioè programmi per navigare sul web."
  },
  {
    id: "INF-0091", argomento: "internet", livello: 1,
    testo: "Che cos'è un URL?",
    opzioni: ["Un tipo di virus che si diffonde via email", "Una parte del processore dedicata ai calcoli", "L'indirizzo di una pagina web", "Un programma di scrittura"],
    esatta: 2,
    spiegazione: "L'URL è l'indirizzo che si scrive nel browser, per esempio https://www.esempio.it."
  },
  {
    id: "INF-0092", argomento: "internet", livello: 2,
    testo: "Che cosa sono i cookie di un sito web?",
    opzioni: ["Piccoli file che il sito salva nel browser per ricordare informazioni", "Programmi gratuiti per scaricare video e musica", "Immagini pubblicitarie", "Virus che rubano le password salvate nel browser"],
    esatta: 0,
    spiegazione: "I cookie ricordano per esempio l'accesso o il carrello; i siti devono chiedere il consenso per quelli non necessari."
  },
  {
    id: "INF-0093", argomento: "internet", livello: 2,
    testo: "Che cosa significa scaricare (fare il «download» di) un file?",
    opzioni: ["Cancellarlo definitivamente dal computer", "Inviarlo per email a un altro destinatario", "Copiarlo da internet sul proprio dispositivo", "Stamparlo"],
    esatta: 2,
    spiegazione: "Download significa ricevere un file da internet. L'operazione contraria, cioè inviarlo, si chiama upload."
  },
  {
    id: "INF-0094", argomento: "internet", livello: 2,
    testo: "Che cosa significa il termine «upload»?",
    opzioni: ["Caricare un file dal proprio dispositivo verso internet", "Aggiornare il sistema operativo all'ultima versione", "Scaricare un file da internet sul proprio dispositivo", "Svuotare il cestino"],
    esatta: 0,
    spiegazione: "Si fa un upload, per esempio, quando si carica una foto su un social o un documento su un sito."
  },
  {
    id: "INF-0095", argomento: "internet", livello: 1,
    testo: "A che cosa serve un allegato in un'email?",
    opzioni: ["A bloccare un mittente indesiderato", "A cambiare la password della casella", "A inviare un file insieme al messaggio", "A tradurre il testo"],
    esatta: 2,
    spiegazione: "Con l'allegato si spediscono documenti, foto o altri file insieme all'email."
  },
  {
    id: "INF-0096", argomento: "internet", livello: 2,
    testo: "Quando si risponde a un'email con «Rispondi a tutti», il messaggio arriva:",
    opzioni: ["Al mittente e a tutti i destinatari visibili del messaggio originale", "Solo al mittente", "A tutti i contatti presenti nella rubrica dell'account", "Solo ai destinatari che erano in copia nascosta (Ccn)"],
    esatta: 0,
    spiegazione: "«Rispondi a tutti» include mittente e destinatari in A e Cc. Chi era in Ccn non riceve la risposta."
  },
  {
    id: "INF-0097", argomento: "internet", livello: 2,
    testo: "Che cos'è il Wi-Fi?",
    opzioni: ["Un formato di file audio", "Un tipo di cavo per collegare il monitor al computer", "Una tecnologia per collegarsi a una rete senza fili", "Un programma antivirus incluso in Windows"],
    esatta: 2,
    spiegazione: "Il Wi-Fi collega computer e telefoni alla rete tramite onde radio, di solito attraverso un router."
  },
  {
    id: "INF-0098", argomento: "internet", livello: 3,
    testo: "Che cos'è il DNS?",
    opzioni: ["La memoria interna del router che salva le password", "Un tipo di virus informatico", "Il sistema che traduce i nomi dei siti negli indirizzi IP", "Un programma per creare e pubblicare siti web"],
    esatta: 2,
    spiegazione: "Quando si scrive un indirizzo come www.esempio.it, il DNS trova l'indirizzo IP del server corrispondente."
  },
  {
    id: "INF-0099", argomento: "internet", livello: 2,
    testo: "Che cosa si intende per «social network»?",
    opzioni: ["Una piattaforma online dove le persone condividono contenuti e comunicano", "Un cavo di rete usato per collegare i computer dell'ufficio", "Una rete elettrica", "Un programma di contabilità per le piccole aziende"],
    esatta: 0,
    spiegazione: "Facebook, Instagram e LinkedIn sono esempi di social network."
  },
  {
    id: "INF-0100", argomento: "sicurezza", livello: 1,
    testo: "Che cos'è un antivirus?",
    opzioni: ["Un programma per scrivere e impaginare documenti", "Un programma che individua e rimuove i software dannosi", "Un componente del monitor", "Un tipo di connessione internet più sicura del Wi-Fi"],
    esatta: 1,
    spiegazione: "L'antivirus controlla file e programmi alla ricerca di malware e li blocca o li elimina."
  },
  {
    id: "INF-0101", argomento: "sicurezza", livello: 2,
    testo: "Che cos'è lo «spam»?",
    opzioni: ["Un tipo di backup automatico dei messaggi", "Posta indesiderata inviata in massa", "Una cartella di Windows", "Un aggiornamento del sistema scaricato di notte"],
    esatta: 1,
    spiegazione: "Lo spam è pubblicità o truffa inviata a moltissimi indirizzi; spesso finisce in una cartella apposita."
  },
  {
    id: "INF-0102", argomento: "sicurezza", livello: 2,
    testo: "Che cos'è un «trojan» (cavallo di Troia) in informatica?",
    opzioni: ["Un componente del processore che gestisce la memoria", "Un malware nascosto dentro un programma che sembra innocuo", "Un programma antivirus gratuito per Windows", "Un tipo di stampante"],
    esatta: 1,
    spiegazione: "Come nel mito, il trojan entra travestito da programma utile e poi agisce di nascosto."
  },
  {
    id: "INF-0103", argomento: "sicurezza", livello: 2,
    testo: "Che cosa conviene fare se un'email chiede di cliccare un link per «sbloccare» il conto in banca?",
    opzioni: ["Inoltrarla a tutti i contatti", "Cliccare subito per non perdere l'accesso al conto", "Non cliccare e controllare direttamente con la banca", "Rispondere indicando il PIN per verificare l'identità"],
    esatta: 2,
    spiegazione: "È un tipico tentativo di phishing: le banche non chiedono mai codici o password via email."
  },
  {
    id: "INF-0104", argomento: "sicurezza", livello: 2,
    testo: "Perché è importante installare gli aggiornamenti di sicurezza?",
    opzioni: ["Perché cancellano i file vecchi e liberano spazio sul disco", "Perché cambiano da sole le password di tutti gli account", "Perché cambiano la password da soli", "Perché chiudono falle che i malintenzionati potrebbero sfruttare"],
    esatta: 3,
    spiegazione: "Molti attacchi sfruttano difetti già corretti dagli aggiornamenti: tenere tutto aggiornato riduce i rischi."
  },
  {
    id: "INF-0105", argomento: "sicurezza", livello: 3,
    testo: "Che cos'è la crittografia?",
    opzioni: ["Un metodo per comprimere le foto senza perdere qualità", "Un tipo di stampa", "Un programma di videoscrittura per documenti riservati", "Una tecnica che rende i dati leggibili solo da chi ha la chiave"],
    esatta: 3,
    spiegazione: "La crittografia protegge i dati trasformandoli in un codice: senza la chiave giusta restano illeggibili."
  },
  {
    id: "INF-0106", argomento: "sicurezza", livello: 2,
    testo: "Che cosa si intende per «furto d'identità» online?",
    opzioni: ["La perdita improvvisa della connessione internet", "L'uso dei dati personali di qualcuno per fingersi lui", "La cancellazione automatica di un account inattivo", "Il blocco dello schermo"],
    esatta: 1,
    spiegazione: "Con dati e credenziali rubate un truffatore può aprire conti, fare acquisti o chiedere prestiti a nome della vittima."
  },
  {
    id: "INF-0107", argomento: "servizi digitali", livello: 2,
    testo: "Che cos'è la CIE?",
    opzioni: ["La Carta d'Identità Elettronica, usabile anche per accedere ai servizi online", "Una moneta digitale emessa dalla Banca Centrale Europea", "Un programma di posta", "Un tipo di chiavetta USB per salvare i documenti personali"],
    esatta: 0,
    spiegazione: "La CIE, come lo SPID, permette di entrare nei siti della pubblica amministrazione."
  },
  {
    id: "INF-0108", argomento: "servizi digitali", livello: 2,
    testo: "Che cos'è l'app IO?",
    opzioni: ["Un antivirus gratuito distribuito dal Ministero dell'Interno", "L'app dei servizi pubblici, per ricevere avvisi e pagare la pubblica amministrazione", "Un gioco educativo", "Un social network per comunicare con gli uffici del Comune"],
    esatta: 1,
    spiegazione: "Con l'app IO si ricevono messaggi dagli enti pubblici, si pagano tributi e si conservano documenti digitali."
  },
  {
    id: "INF-0109", argomento: "servizi digitali", livello: 3,
    testo: "Che cos'è la firma digitale?",
    opzioni: ["Una fotografia della propria firma inserita nel documento", "Il nome scritto in fondo a un'email", "Una password che protegge il computer da accessi non autorizzati", "Una firma elettronica che ha lo stesso valore legale di quella autografa"],
    esatta: 3,
    spiegazione: "La firma digitale garantisce chi ha firmato e che il documento non è stato modificato."
  }

]);
