// Gera o app completo, com as questões das provas originais.
//   npm run build   -> docs/index.html (o site) e App com provas originais (uso pessoal).html (cópia para baixar)
const fs = require('fs');
const { montar, de } = require('./dados.js');

const { html, total } = montar();
for (const saida of [de('docs', 'index.html'), de('App com provas originais (uso pessoal).html')]) {
  fs.writeFileSync(saida, html);
  console.log(saida);
}
console.log(`${total.t} tópicos, ${total.a} adaptações, ${total.o} questões reais`);
