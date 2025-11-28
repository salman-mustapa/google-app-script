function latihan1() {

  // ambil sheet yang active dan simpan pada variabel sheet
  var sheet = SpreadsheetApp.getActiveSheet();
  // ambil data yang ada pada sheet tersebut
  var data = sheet.getRange('A1').getValue();
  // buat peta
  var map = Maps.newStaticMap().addMarker(data);

  // Send Email
  var sendEmail = GmailApp.sendEmail('id.salmanmustapa@gmail.com', 'MAP', 'See Bellow', {attachments: [map]});

  // catat dengan log
  Logger.log(sheet);
  Logger.log(data);
  Logger.log(map);
  Logger.log(sendEmail);

}