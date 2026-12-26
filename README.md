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

1. Instale o [clasp](https://github.com/google/clasp): `npm install -g @google/clasp`
2. Faça login: `clasp login`
3. Crie um arquivo `.clasp.json` na raiz com o ID do seu projeto:
   ```json
   { "scriptId": "SEU_SCRIPT_ID", "rootDir": "Scripts" }
   ```
4. Envie o código: `clasp push`
5. No editor do Apps Script, abra **Implantar > Testar implantações** e escolha **App da Web**.
