function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('Olá Mundo')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saudar(nome) {
  return 'Olá, ' + String(nome).trim();
}
