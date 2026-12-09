/**
 * WeDo Simulator – servizio iscrizioni
 * Salva le iscrizioni inviate dalla demo in questo foglio di calcolo e,
 * se attivato, manda all'iscritto un'email con il link all'app ufficiale.
 *
 * Installazione: Estensioni > Apps Script nel foglio, incollare questo file,
 * poi Esegui il deployment > Nuovo deployment > App web
 *   Esegui come: Me    ·    Chi ha accesso: Chiunque
 * e copiare l'URL che finisce con /exec in WEDO_CONFIG.ISCRIZIONE_URL della demo.
 *
 * Autore: Giovanni Silvestro — Licenza CC BY-NC 4.0
 */
const CONFIG = {
  FOGLIO: 'Iscrizioni',
  INVIA_EMAIL: false,                 // true = manda l'email di benvenuto con il link
  APP_UFFICIALE_URL: '',              // link inserito nell'email
  NOME_MITTENTE: 'WeDo Simulator',
  OGGETTO: 'La tua iscrizione a WeDo Simulator'
};
const INTESTAZIONI = ['Data', 'Email', 'Nome', 'Ruolo', 'Informativa accettata', 'Versione informativa', 'Fonte', 'Email inviata'];

function doGet() {
  return ContentService.createTextOutput('WeDo Simulator – servizio iscrizioni attivo.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.sito) return risposta({ok: true});                       // campo trappola compilato: probabile robot
    const email = String(d.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) return risposta({ok: false, error: 'Indirizzo email non valido.'});
    if (d.consenso !== true) return risposta({ok: false, error: 'Serve la conferma della lettura dell\'informativa.'});

    const sh = foglio();
    const ultima = sh.getLastRow();
    if (ultima > 1) {
      const gia = sh.getRange(2, 2, ultima - 1, 1).getValues().some(r => String(r[0]).toLowerCase() === email);
      if (gia) return risposta({ok: true, gia: true});
    }

    let inviata = 'no';
    if (CONFIG.INVIA_EMAIL && CONFIG.APP_UFFICIALE_URL) {
      if (MailApp.getRemainingDailyQuota() > 0) {
        MailApp.sendEmail({
          to: email, name: CONFIG.NOME_MITTENTE, subject: CONFIG.OGGETTO,
          htmlBody: '<p>Ciao' + (d.nome ? ' ' + html(d.nome) : '') + ',</p>' +
                    '<p>grazie per esserti iscritto a <b>WeDo Simulator</b>.</p>' +
                    '<p>Ecco il link all\'app ufficiale: <a href="' + html(CONFIG.APP_UFFICIALE_URL) + '">' + html(CONFIG.APP_UFFICIALE_URL) + '</a></p>' +
                    '<p>Se non hai chiesto tu l\'iscrizione, rispondi a questa email e cancelleremo i tuoi dati.</p>'
        });
        inviata = 'sì';
      } else {
        inviata = 'no (quota giornaliera esaurita)';
      }
    }
    sh.appendRow([new Date(), testo(email), testo(d.nome), testo(d.ruolo), 'sì', testo(d.informativa), testo(d.fonte), inviata]);
    return risposta({ok: true, emailInviata: inviata === 'sì'});
  } catch (err) {
    console.error(err);
    return risposta({ok: false, error: 'Errore del servizio. Riprova più tardi.'});
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function foglio() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CONFIG.FOGLIO);
  if (!sh) {
    sh = ss.insertSheet(CONFIG.FOGLIO);
    sh.appendRow(INTESTAZIONI);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, INTESTAZIONI.length).setFontWeight('bold');
  }
  return sh;
}

// Evita che un testo inviato venga interpretato dal foglio come formula
function testo(v) {
  const s = String(v == null ? '' : v).slice(0, 120);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function html(s) {
  return String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
}
function risposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
