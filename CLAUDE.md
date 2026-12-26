# CLAUDE.md

Web app em Google Apps Script. Código em `Scripts/`, sincronizado com `clasp`. Veja o README.md.

## Começar
    git status
    clasp pull
    git status          (se mudou algo: add, status e commit)

## Alterar e testar
    (editar e salvar)
    git diff
    clasp push
    (testar no /dev)

## Registrar e enviar
    git add .
    git status
    git commit -m "o que mudou"
    git push

## Desfazer o último commit
    git status
    git revert HEAD --no-edit
    clasp push
    (testar no /dev)
    git push
    git log --oneline
