# Projeto Apps Script

App web simples feito com Google Apps Script.

## Funcionalidade

A página mostra o título "Olá Mundo", um campo para digitar o nome e um botão. Ao enviar, o app responde "Olá, [nome]".

## Estrutura

| Arquivo | Descrição |
| --- | --- |
| `Scripts/Código.gs` | Código do servidor (`doGet` e `saudar`) |
| `Scripts/Index.html` | Interface da página |
| `Scripts/appsscript.json` | Manifesto do projeto |

## Como usar

Antes de começar:

- Instale o [Node.js](https://nodejs.org), que inclui o `npm`.
- Ative a API do Apps Script em <https://script.google.com/home/usersettings>.

1. Instale o [clasp](https://github.com/google/clasp): `npm install -g @google/clasp`
2. Faça login: `clasp login`
3. Crie um arquivo `.clasp.json` na raiz com o ID do seu projeto (no editor do Apps Script, em **Configurações do projeto**):
   ```json
   { "scriptId": "SEU_SCRIPT_ID", "rootDir": "Scripts" }
   ```
4. Envie o código: `clasp push`

   > **Atenção:** o `clasp push` substitui os arquivos do projeto remoto. Use um projeto novo ou faça antes uma cópia do que já existe nele.
5. No editor do Apps Script, abra **Implantar > Testar implantações** e escolha **App da Web**.

## Acesso

Pela configuração em `Scripts/appsscript.json` (`"access": "MYSELF"` e `"executeAs": "USER_DEPLOYING"`), só o dono da implantação consegue abrir o app, e o código é executado com a conta dele.
