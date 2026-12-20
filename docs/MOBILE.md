# Mobile/PWA — molde ESP-07

Breakpoint movel testado, safe-area, manifest com icones maskable
distintos, service worker com cache versionado quando PWA, alvo de
toque >= 44px e texto legivel sem zoom forcado.

## Manifest rico (ESP-07, baseline A125, 20/12/2026)

Atalhos do app no manifest, apontando para rota ou âncora que existe
na página: Conferir um site (./#conferir); Conferências salvas (./#salvos); Fontes oficiais (./#fontes). Ícone de cada atalho é o ícone já servido do app.

Capturas no manifest: `screenshots/desktop.png` (1440x900, wide) e
`screenshots/celular.png` (390x844, narrow), copiadas da baseline
visual versionada (`tests/visual/resultado-desktop.png` e `tests/visual/resultado-mobile.png`) para o caminho servido
em `public/screenshots/`, com tamanho e tipo conferidos no PNG.

share_target: N/A justificado. O app não recebe conteúdo compartilhado de outros apps e nenhum handler lê título, texto ou URL de compartilhamento. O único parâmetro de URL aceito é o de demonstração, justamente para link de terceiro não forjar veredito.
Criar a entrada sem destino real seria decorativo. Revisitar somente
se surgir uma entrada real por compartilhamento, com handler que leia
os parâmetros e trate o conteúdo recebido com validação.
