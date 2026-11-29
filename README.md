# Manhunt Italia

Caccia all'uomo nelle città italiane, giocata dal browser del telefono. App in italiano, inglese, spagnolo, francese e tedesco.

- **Mappa di tutta Italia** (OpenStreetMap, scurita con un filtro CSS). 41 città con zone pronte: a Roma Centro storico, Trastevere, Villa Borghese, Mura Aureliane, Colosseo; nelle altre un cerchio di 1 o 2 km attorno al centro. Si può anche usare "attorno a me" o disegnare la zona a mano. Durante la partita la mappa resta sulla città di gioco.
- **Zona di gioco** a cerchio o poligono disegnata dall'host, con restringimento opzionale nel tempo.
- **Posizioni live** di tutti i giocatori, filtrate per ruolo:
  - i cacciatori vedono le prede solo a intervalli ("segnale ogni N minuti", oppure in diretta);
  - chi esce dalla zona viene mostrato in diretta;
  - anche i cacciatori possono essere mostrati alle prede a intervalli ("segnale cacciatori ogni N minuti");
  - le prede ricevono un allarme quando un cacciatore è vicino;
  - arbitri e giocatori catturati vedono tutto.
- **Catture**: il pulsante appare al cacciatore quando è entro la distanza di cattura; la preda può anche arrendersi. La cattura è automatica: con un cacciatore entro la distanza di cattura per 3 secondi la preda viene presa da sola (il pulsante resta come riserva).
- **Kamikaze**: regola opzionale che esiste solo con più di 10 giocatori (arbitri esclusi); con meno non compare. Con più di 10 giocatori una preda a caso diventa kamikaze in segreto; il cacciatore che la prende viene eliminato. Se restano senza cacciatori vincono le prede.
- **Zone di interesse**: ogni 5 minuti (regolabile, 0 = mai) compare una zona di 200 m di raggio in un punto a caso della zona di gioco (se capita vicino ci arrivi, altrimenti no). Chi ci entra entro 50 s e ci resta 30 s di fila vince un bonus estratto a caso: invisibile per 3 segnali, vede i cacciatori per 1 minuto, radar a 300 m per 5 minuti, oppure 4 secondi in meno nella zona successiva (mai due volte di fila). Dentro la zona le prede sono visibili in diretta ai cacciatori; i cacciatori no.
- **Account facoltativo** (nome, cognome, età, lingua, email, password): le password sono salvate solo come hash PBKDF2, dopo 5 tentativi sbagliati l'account si blocca per 10 minuti, si può eliminare dall'app. Nessuna email viene inviata. La lingua scelta nell'account diventa la lingua dell'app.
- Vantaggio iniziale, timer, modalità infezione, cronaca degli eventi, vibrazione, schermo sempre acceso, installabile come app.

## Come funziona

```
public/                 frontend statico (HTML, CSS, JS, Leaflet incluso)
  geo.js                geometria e città, condivise tra browser e server
  i18n.js               traduzioni (it, en, es, fr, de)
netlify/functions/api.mts   API /api/:action (create, join, sync, config, start, catch, ...); gli errori e gli eventi viaggiano come codici
scripts/dev.mjs         server locale con emulatore di Netlify Blobs
```

Lo stato vive in Netlify Blobs (partite, `u/…` account, `s/…` sessioni). Ogni giocatore scrive solo la propria chiave (`g/{codice}/p/{id}`), l'host solo la configurazione (`g/{codice}/game`), le catture sono chiavi create una volta (`g/{codice}/c/{id}`), così come le zone di interesse (`g/{codice}/z/{n}`); i bonus vivono nella chiave del giocatore che li vince. I client fanno `sync` ogni 3,5 secondi inviando la propria posizione e ricevendo lo stato già filtrato per ruolo: le posizioni nascoste non lasciano mai il server. Le partite si cancellano dopo 24 ore.

## Sviluppo

```sh
npm install
npm run dev:local     # http://localhost:8888 (Node 22.18+)
# oppure
npm run dev           # netlify dev
```

La geolocalizzazione del browser funziona solo su `https` o `localhost`.

## Pubblicazione

Collega il repository a Netlify (publish directory `public`, nessun comando di build) oppure `netlify deploy --prod`. Non servono variabili d'ambiente.

## Limiti

Il browser aggiorna la posizione solo con l'app aperta: tenere lo schermo acceso (l'app lo chiede in automatico dove supportato).

## Water Polo Manager

Nella cartella `water-polo-manager/` c'è un gestionale di pallanuoto (React + TypeScript + Vite), indipendente da Manhunt. La versione compilata è in `public/pallanuoto/` e viene quindi pubblicata dal sito all'indirizzo `/pallanuoto/`. Per aggiornarla dopo una modifica: `cd water-polo-manager && npm install && npm run build:site`. Gli account e i salvataggi nel cloud del gioco usano la funzione `netlify/functions/pallanuoto.mts` (store Blobs `pallanuoto`, separato da quello di Manhunt). Dettagli nel [README del gioco](water-polo-manager/README.md).

## California Cookhouse

Sito statico per il ristorante California Cookhouse (Roma), pubblicato all'indirizzo `/california-cookhouse/`. Nessun build: HTML, CSS e JS in `public/california-cookhouse/`.

- **Contenuti** solo da fonti verificate: sito ufficiale californiacookhouse.com (sedi, orari, delivery, lavora con noi, vegan, "la nostra carne", recensioni e valutazioni), menu ufficiale PDF di aprile 2026 (piatti, descrizioni, prezzi, extra, allergeni) e articoli di Puntarella Rossa, Effetto Food e Italia a Tavola (storia, fondatore, filosofia). Menu e sedi sono in `data.js`: per aggiornare un prezzo o un orario basta modificare lì.
- **Immagini** dal sito ufficiale, dal menu (piatti scontornati dalle pagine del PDF) e dagli articoli di stampa, convertite in WebP in `img/`.
- **Palette** dal brand: rosso `#d42027` (CSS del sito ufficiale e logo), verde `#00bb80` (sezione vegetariana), rosa `#f8b8e0` (Pulled Pork Mania), giallo `#f8b030` (murales dei locali).
- **Font** (in `vendor/fonts`, licenza OFL): Fraunces per i titoli (come i titoli del menu), Poppins per i testi (come il sito ufficiale), Reenie Beanie per le note a mano (come la copertina del menu).
- **Reference** di struttura e animazioni: Crav Burgers (Awwwards Site of the Day e Developer Award, giugno 2026): loader con il burger che si compone, titoli giganti, sticker, sezioni a onda, ingredienti in parallasse, foto a polaroid lungo un percorso, logo gigante nel footer con i piatti che cadono.
- **Librerie** in `vendor/`: GSAP 3.15.1 + ScrollTrigger, Lenis 1.3.27. Con "riduci movimento" attivo il loader e le animazioni vengono saltati.
