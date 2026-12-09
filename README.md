# WeDo Simulator

Coding a blocchi per **LEGO® WeDo 2.0**, con simulatore 3D, in un'unica pagina web (`index.html`).

- **Modalità Classica**: blocchi con testo (Blockly), rover 3D con motori, sensore di distanza e di inclinazione, piste e rampe; collegamento Bluetooth a uno Smarthub WeDo 2.0 vero.
- **Modalità Fiaba** (scuola dell'infanzia e classe prima): blocchi a icone con spiegazione vocale, bosco di Cappuccetto Rosso in 3D, fino a tre robot (Cappuccetto, Lupo, Nonna), messaggi registrati, voci regolabili.
- **Istruzioni blocco per blocco** dal menu ☰, introduzione video, versione **demo** con modulo di iscrizione salvato su Google Sheets tramite Apps Script.

## Pubblicare con GitHub Pages

1. In questo repository apri **Settings → Pages**.
2. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, e salva.
3. Dopo qualche minuto l'app è online all'indirizzo `https://<nome-utente>.github.io/<nome-repository>/`.

Aperta così, in una scheda propria, l'app può usare **microfono** e **Bluetooth** (Chrome o Edge). Se la incorpori in Google Sites con "Incorpora codice", microfono e Bluetooth vengono bloccati dal browser: in Google Sites conviene mettere un **pulsante con il link** alla pagina di GitHub Pages.

> Con un account GitHub gratuito, GitHub Pages funziona solo con repository **pubblici**: chiunque può vedere il codice.

## Configurazione

In `index.html` cerca `WEDO_CONFIG`:

```javascript
const WEDO_CONFIG = {
  ISCRIZIONE_URL: '...',      // indirizzo /exec della web app Apps Script
  APP_UFFICIALE_URL: '',      // link all'app ufficiale mostrato dopo l'iscrizione
  TITOLARE: 'Giovanni Silvestro',
  CONTATTO_PRIVACY: ''        // email per le richieste sui dati personali
};
```

## Servizio iscrizioni (Apps Script)

Il file `apps-script/Codice-iscrizioni.gs` va incollato in un foglio Google (**Estensioni → Apps Script**) e pubblicato come **App web** (*Esegui come: Me*, *Chi ha accesso: Chiunque*). Le iscrizioni finiscono nella scheda **Iscrizioni** del foglio.
Dopo ogni modifica allo script: **Gestisci deployment → Modifica → Nuova versione**.

## Requisiti

- Browser recente. Bluetooth: Chrome o Edge su computer, Chromebook o Android (non iPad/iPhone, Firefox, Safari).
- Connessione a internet: Blockly e Three.js si caricano da cdn.jsdelivr.net.

## Riconoscimenti

- [Blockly](https://github.com/google/blockly) (licenza Apache 2.0) e [Three.js](https://github.com/mrdoob/three.js) (licenza MIT), caricati da CDN.
- Il protocollo Bluetooth dello Smarthub WeDo 2.0 segue l'estensione WeDo 2.0 di [Scratch 3](https://github.com/scratchfoundation/scratch-vm).
- LEGO® e WeDo sono marchi del Gruppo LEGO, che non sponsorizza né approva questo progetto.

## Licenza

Autore: Giovanni Silvestro — Licenza [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.it).
