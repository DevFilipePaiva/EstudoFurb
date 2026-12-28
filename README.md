# Questões FURB · Guarda Municipal de Balneário Camboriú

App para treinar questões no estilo da banca FURB, feito para o concurso da Guarda Municipal de Balneário Camboriú (Edital 001/2026). Funciona no celular e no computador, em um único arquivo HTML.

São **1.380 questões adaptadas** em 69 tópicos e 9 matérias, todas com explicação. Elas foram **escritas pelo Claude (IA)** no estilo da banca, a partir do conteúdo programático. Não são questões de prova e podem ter erro: na dúvida, vale a lei.

O app traz também **129 questões reais**, tiradas de provas da FURB, em uma aba separada.

## O que o app faz

- Escolha por matéria e por tópico.
- Resposta certa circulada em verde e errada em vermelho, com a explicação embaixo.
- Contador de certas e erradas.
- Botões para voltar e pular questões.
- Alternativas embaralhadas a cada vez que a questão é refeita.
- Gráficos de desempenho por matéria.
- Conta com e-mail e senha, e foto de perfil.

## Como usar

Abra o arquivo `docs/index.html` no navegador. Não precisa instalar nada.

## Colocar no ar com o GitHub Pages

1. No repositório, abra **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/docs`, e salve.

Em contas gratuitas, o GitHub Pages exige repositório público.

## Pastas

| Pasta | O que tem |
| --- | --- |
| `docs/` | O site pronto. `index.html` é o app, gerado pelo comando de build. |
| `docs/estudo/` | Páginas de estudo: mapa de matérias, provas por matéria e análise da banca. |
| `src/app.html` | O código do app, sem as questões. |
| `dados/materias.json` | Matérias e tópicos. |
| `dados/questoes/` | As questões, um arquivo por matéria. |
| `scripts/` | Gera o app e confere as questões. |
| `guias/` | Como ativar o login com Google (opcional). |

As questões das provas originais ficam em `pessoal/questoes-reais.json`. O arquivo `App com provas originais (uso pessoal).html` é uma cópia do site para baixar e abrir no computador.

## Mudar o app ou as questões

É preciso ter o [Node.js](https://nodejs.org) 18 ou mais novo. Não há dependências para instalar.

```
npm run build
npm test
```

O primeiro comando gera o `docs/index.html` e a cópia para baixar. O segundo confere as questões e avisa se o site está desatualizado. Não edite o `docs/index.html` direto: o próximo build apaga a mudança.

Cada questão ocupa uma linha, com os campos separados por `|`:

```
# ETa - Ética no serviço público
Enunciado|alternativa certa|errada|errada|errada|errada|explicação
```

A certa vem sempre primeiro no arquivo. O app embaralha na tela. Acrescente questões novas no fim do tópico, porque o progresso salvo usa a posição de cada uma.

## Limites

- **As contas ficam só no navegador.** Não há servidor: a conta e o progresso não passam de um aparelho para outro, e não há recuperação de senha.
- **O login separa os alunos, mas não protege o conteúdo.** As questões estão dentro do arquivo.
- **As fontes vêm do Google Fonts.** Sem internet, o app funciona com a fonte do aparelho.

## Aviso

Projeto de estudo independente, sem vínculo com a FURB nem com a Prefeitura de Balneário Camboriú. O app reproduz questões de provas da FURB. As páginas de estudo trazem links para onde as provas estão publicadas.
