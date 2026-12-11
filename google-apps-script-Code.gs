/**
 * Анонимный приём свадебных RSVP в Google Таблицу.
 * Один раз запустите setup() в редакторе Apps Script, затем разверните
 * проект как веб-приложение: выполнять от имени владельца, доступ — Все.
 */
function getOrCreateResponsesSheet_() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty('RSVP_SPREADSHEET_ID');
  let spreadsheet;

  if (spreadsheetId) {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } else {
    spreadsheet = SpreadsheetApp.create('Ответы гостей — свадьба 19.12.2026');
    properties.setProperty('RSVP_SPREADSHEET_ID', spreadsheet.getId());
  }

  let sheet = spreadsheet.getSheetByName('Ответы');
  if (!sheet) sheet = spreadsheet.insertSheet('Ответы');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Дата и время', 'Имя гостя', 'Присутствие', 'Количество гостей', 'Комментарий']);
    sheet.setFrozenRows(1);
  }
  return { spreadsheet: spreadsheet, sheet: sheet };
}

function setup() {
  const result = getOrCreateResponsesSheet_();
  Logger.log('Таблица ответов: ' + result.spreadsheet.getUrl());
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    // Минимальная проверка входящих полей.
    const name = String(data.name || '').trim().slice(0, 100);
    const attendance = String(data.attendance || '').trim().slice(0, 100);
    const guests = Math.max(1, Math.min(10, Number(data.guests) || 1));
    const comment = String(data.comment || '').trim().slice(0, 1000);
    if (!name || !attendance) throw new Error('Не заполнены обязательные поля');

    const result = getOrCreateResponsesSheet_();
    result.sheet.appendRow([new Date(), name, attendance, guests, comment]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    console.error(error);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
