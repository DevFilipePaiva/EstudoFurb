# Ativar o login com Google (opcional)

O app já funciona com e-mail e senha. O login com Google é um acréscimo e só funciona com o app em um endereço `https`.

## 1. Colocar o app no ar

Siga a parte **Colocar no ar com o GitHub Pages** do [README](../README.md). O endereço fica parecido com `https://seu-usuario.github.io/nome-do-repositorio/`.

No celular, abra esse endereço e escolha **Adicionar à tela inicial** no menu do navegador.

## 2. Criar o ID do Google (grátis)

1. Entre em <https://console.cloud.google.com> com a sua conta Google.
2. Crie um projeto. Pode chamar de "Questoes FURB".
3. No menu, abra **Google Auth Platform** (ou **Tela de permissão OAuth**).
   - Preencha o nome do app e o seu e-mail.
   - Em **Público-alvo**, escolha **Externo**.
   - Publique o app. Enquanto ele estiver "em teste", só entram os e-mails cadastrados como testadores.
4. Abra **Clientes** (ou **Credenciais**) e crie um cliente do tipo **Aplicativo da Web**.
5. Em **Origens JavaScript autorizadas**, coloque só o começo do endereço, sem o nome do repositório e sem barra no final. Exemplo: `https://seu-usuario.github.io`
6. Copie o **ID do cliente**. Ele termina com `.apps.googleusercontent.com`.

Não use a "chave secreta". O app não precisa dela, e ela não deve ir para o repositório.

Os nomes dos menus do Google podem mudar um pouco.

## 3. Ligar o login no app

1. Abra `src/app.html` e procure, logo no começo, esta linha:

   ```js
   var GOOGLE_CLIENT_ID = "";
   ```

2. Cole o ID entre as aspas:

   ```js
   var GOOGLE_CLIENT_ID = "123456-abc.apps.googleusercontent.com";
   ```

3. Rode `npm run build` e envie as mudanças para o GitHub.

A mudança pode levar alguns minutos para valer no Google.

## Bom saber

- O login identifica a pessoa e separa o progresso de cada uma. Não é uma tranca forte.
- O progresso fica no navegador de cada aparelho. Não passa do celular para o computador.
- Quem já usava o app com e-mail e senha começa do zero ao entrar com o Google.
