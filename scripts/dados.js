// Lê as matérias e as questões da pasta "dados" e devolve no formato que o app usa.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const de = (...p) => path.join(RAIZ, ...p);

function carregar() {
  const { materias, topicos } = JSON.parse(fs.readFileSync(de('dados', 'materias.json'), 'utf8'));
  const questoes = {};
  for (const m of materias) {
    let topico = '';
    const linhas = fs.readFileSync(de('dados', 'questoes', m.id + '.txt'), 'utf8').split(/\r?\n/);
    linhas.forEach((linha, i) => {
      if (!linha.trim()) return;
      if (linha[0] === '#') {
        topico = linha.slice(1).trim().split(' ')[0];
        questoes[topico] = questoes[topico] || [];
        return;
      }
      if (!topico) throw Error(`${m.id}.txt, linha ${i + 1}: questão sem tópico`);
      questoes[topico].push(linha.split('|').map((s) => s.trim()));
    });
  }
  for (const t of materias.flatMap((m) => m.topicos)) {
    if (!questoes[t] || !topicos[t]) throw Error('Tópico sem questões ou sem nome: ' + t);
  }
  return { materias, topicos, questoes };
}

// monta o app em um único HTML, com as adaptações e as questões das provas originais
function montar() {
  const marca = require('./marca.js');
  const reais = JSON.parse(fs.readFileSync(de('pessoal', 'questoes-reais.json'), 'utf8'));
  const { materias, topicos, questoes } = carregar();
  const codigos = materias.flatMap((m) => m.topicos);
  const D = {
    T: Object.fromEntries(codigos.map((c) => [c, topicos[c]])),
    M: materias.map((m) => [m.id, m.nome, m.peso, m.topicos]),
    A: questoes,
    st: { t: codigos.length, a: codigos.reduce((s, c) => s + questoes[c].length, 0) },
  };
  for (const k in reais.Q) reais.Q[k].forEach((q) => { q[7] = marca(k + '.' + q[0], q[7]); });
  D.O = reais;
  D.st.o = Object.values(reais.Q).flat().length;
  const json = JSON.stringify(D).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
  const html = fs.readFileSync(de('src', 'app.html'), 'utf8').replace(/\r\n/g, '\n').replace('/*DADOS*/', () => json);
  return { html, total: D.st };
}

module.exports = { carregar, montar, de };
