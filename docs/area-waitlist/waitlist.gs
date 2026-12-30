/*
 * Lista de espera de AREA (solund.app/area).
 * Va pegado en una planilla de Google PRIVADA y propia (Extensiones > Apps
 * Script), nunca en la de outliers. Instructivo: README.md de esta carpeta.
 *
 * Solo escribe, y solo con el secreto guardado en la propiedad del script
 * WAITLIST_SECRET. No devuelve ningún dato de la planilla.
 */

var HOJA = 'Waitlist';
var CABECERA = ['ts', 'email', 'origen', 'pais'];
var ORIGENES = ['ig-dm', 'ig-bio', 'otro'];

function doGet() {
  return responder({ ok: false });
}

function doPost(e) {
  var datos;
  try {
    datos = JSON.parse(e.postData.contents);
  } catch (err) {
    return responder({ ok: false });
  }

  var secreto = PropertiesService.getScriptProperties().getProperty('WAITLIST_SECRET');
  if (!secreto || !datos || datos.secreto !== secreto) return responder({ ok: false });

  var email = String(datos.email || '').trim().toLowerCase();
  if (!email || email.length > 254 || email.indexOf('@') < 1) return responder({ ok: false });

  // El lock evita filas dobles si llegan dos pedidos a la vez.
  var lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    var hoja = obtenerHoja();
    var filas = hoja.getLastRow();
    if (filas > 1) {
      var mails = hoja.getRange(2, 2, filas - 1, 1).getValues();
      for (var i = 0; i < mails.length; i++) {
        var guardado = String(mails[i][0]).replace(/^'/, '').toLowerCase();
        if (guardado === email) return responder({ ok: true, repetido: true });
      }
    }
    var origen = ORIGENES.indexOf(datos.origen) >= 0 ? datos.origen : 'otro';
    hoja.appendRow([datos.ts, email, origen, datos.pais].map(sinFormulas));
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function obtenerHoja() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) hoja.appendRow(CABECERA);
  return hoja;
}

// Un texto que empieza así, Sheets lo lee como fórmula. El apóstrofo lo deja como texto.
function sinFormulas(valor) {
  var texto = String(valor == null ? '' : valor);
  return /^[=+\-@\t\r\n]/.test(texto) ? "'" + texto : texto;
}

function responder(cuerpo) {
  return ContentService.createTextOutput(JSON.stringify(cuerpo))
    .setMimeType(ContentService.MimeType.JSON);
}
