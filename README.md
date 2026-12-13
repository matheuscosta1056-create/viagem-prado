# Viagem Prado

App para acompanhar viagem de carro. O roteiro deste repositório é só um exemplo: o de verdade é enviado por link ("Editar roteiro" → "Enviar roteiro") e fica só no celular. Funciona no Android e no iPhone, instala na tela inicial e abre sem internet.

## Arquivos (enviar todos juntos, na mesma pasta)

- index.html
- sw.js
- manifest.webmanifest
- icon-180.png, icon-192.png, icon-512.png

## Publicar no GitHub Pages pelo celular

1. github.com → **New repository** → nome `viagem-prado` → Public → Create.
2. **uploading an existing file** → selecione os 6 arquivos de uma vez → Commit changes.
3. **Settings → Pages** → Branch `main`, pasta `/ (root)` → Save.
4. Em 1–2 min: `https://SEU-USUARIO.github.io/viagem-prado/`

Pelo Claude Code no PC: "publique a pasta viagem-prado no GitHub Pages".

## Instalar

- Android (Chrome): abrir o link → ⋮ → **Instalar app**.
- iPhone (Safari): abrir o link → Compartilhar → **Adicionar à Tela de Início**.

Abra o app uma vez com internet antes de sair. Depois ele abre offline.

## Atualizar depois

Troque o index.html e aumente a versão em `sw.js` (`viagem-prado-v6`, `v7`…). Os celulares pegam a versão nova na próxima abertura com internet.
