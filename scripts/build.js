// Gera o app.
//   npm run build           -> docs/index.html (versão pública)
//   npm run build:pessoal   -> App com provas originais (uso pessoal).html (com as questões das provas; não vai para o GitHub)
const fs = require('fs');
const { montar, de } = require('./dados.js');

const pessoal = process.argv.includes('--pessoal');
let reais;
if (pessoal) {
  const arq = de('pessoal', 'questoes-reais.json');
  if (!fs.existsSync(arq)) {
    console.error('Falta o arquivo pessoal/questoes-reais.json. Ele não faz parte do repositório.');
    process.exit(1);
  }
  reais = JSON.parse(fs.readFileSync(arq, 'utf8'));
}
const saida = pessoal ? de('App com provas originais (uso pessoal).html') : de('docs', 'index.html');
const { html, total } = montar(reais);
fs.writeFileSync(saida, html);
console.log(`${saida}\n${total.t} tópicos, ${total.a} adaptações${total.o ? `, ${total.o} questões reais` : ''}`);
