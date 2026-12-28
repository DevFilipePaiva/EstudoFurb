// Confere as questões e a versão pública. Uso: npm test
const fs = require('fs');
const { carregar, montar, de } = require('./dados.js');

const erros = [];
const { materias, questoes } = carregar();
let total = 0;
for (const t of materias.flatMap((m) => m.topicos)) {
  const q = questoes[t];
  total += q.length;
  if (q.length < 20 || q.length > 100) erros.push(`${t}: ${q.length} questões (o combinado é de 20 a 100)`);
  if (new Set(q.map((x) => x[0] + '|' + x[1])).size !== q.length) erros.push(`${t}: questão repetida`);
  q.forEach((x, i) => {
    const id = `${t}.${i + 1}`;
    if (x.length !== 7) erros.push(`${id}: ${x.length} campos (são 7: enunciado, certa, 4 erradas, explicação)`);
    else if (x.some((c) => !c)) erros.push(`${id}: campo vazio`);
    else if (new Set(x.slice(1, 6)).size !== 5) erros.push(`${id}: alternativas repetidas`);
  });
}

const publico = fs.existsSync(de('docs', 'index.html')) ? fs.readFileSync(de('docs', 'index.html'), 'utf8').replace(/\r\n/g, '\n') : '';
if (publico !== montar().html) erros.push('docs/index.html está desatualizado: rode "npm run build"');
const dados = publico.match(/<script[^>]*id="dados"[^>]*>([\s\S]*?)<\/script>/);
if (!dados) erros.push('docs/index.html: não achei os dados do app');
else if (JSON.parse(dados[1]).O) erros.push('docs/index.html contém questões das provas. Não publique.');

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`Tudo certo: ${total} questões em ${materias.length} matérias.`);
