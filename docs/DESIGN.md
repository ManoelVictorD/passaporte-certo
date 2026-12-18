# Design — Passaporte Certo

## Identidade atribuída (lote 18/12/2026)

**Documento oficial com carimbo de conferência.** A pessoa reconhece a linguagem antes de ler: papel marfim de formulário, azul celeste profundo de repartição no cabeçalho, selo circular, campos numerados ("Campo 01/02/03"), linha pontilhada de preenchimento e o veredito como **carimbo** — borda dupla, caixa alta, leve rotação — vermelho quando é golpe, âmbar quando é conferir, verde quando confere. Cada sinal ganha seu próprio selo carimbado ("Sinal de golpe" / "Confira" / "Confere").

Nenhuma cor da paleta Armadaine (`#0A1628`, `#00D4B8`, `#FFB020`) — trava em `tests/static.test.js`. Nenhum brasão nem marca oficial imitada: o selo "PC" é genérico, e o aviso educativo declara que não há vínculo com a Polícia Federal ou o gov.br. Nenhum layout de outro projeto: aqui não há grade de cards nem painel; é um formulário oficial em papel com carimbos.

## Tokens (versionados em `src/styles.css`, `:root`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--papel` / `--papel-cartao` | `#f6f1e3` / `#fffdf4` | fundo marfim e superfície de leitura |
| `--tinta` / `--tinta-suave` | `#1d2733` / `#4c5a68` | texto principal e secundário |
| `--azul` / `--azul-claro` / `--azul-fundo` | `#0b3d66` / `#14507f` / `#e3edf6` | cabeçalho, títulos de campo, destaques |
| `--carimbo-vermelho` / `--carimbo-fundo` | `#b3231b` / `#fbeae8` | carimbo PARE, botão principal, erros |
| `--atencao` / `--atencao-fundo` | `#8a5a00` / `#fdf3d7` | carimbo CONFIRA |
| `--confere` / `--confere-fundo` | `#0b5d3b` / `#e4f2e9` | carimbo SINAIS CONFEREM |
| `--borda` / `--linha-form` | `#c9bfa5` / `#9db3c6` | bordas e linha pontilhada do formulário |
| `--fonte-titulo` / `--fonte-corpo` | Liberation Sans embutida (woff2, OFL) | títulos em caixa alta e leitura |
| `--esp-1..4`, `--raio`, `--sombra` | escala de respiro | espaçamento consistente |

Cor nunca é o único sinal: cada carimbo traz o veredito em frase completa e cada sinal traz selo textual. Contraste conferido pelo axe nos 3 viewports (regra de contraste ligada, zero critical/serious).

## Componentes

- **Cabeçalho de documento**: faixa azul com borda dupla, selo circular "PC" levemente rotacionado, título em caixa alta e navegação sublinhada (toque ≥ 44px).
- **Formulário oficial**: campos numerados, rótulos em caixa alta azul, linha pontilhada de preenchimento, opções em `fieldset` com alvo de 44px e ajuda curta sob o campo.
- **Botão-carimbo**: vermelho com borda dupla branca e contorno, caixa alta — o ato de carimbar o veredito.
- **Carimbo do veredito**: borda dupla na cor do veredito, rotação de -0,6°, kicker de conferência local e detalhe em tinta neutra.
- **Sinais**: itens com barra lateral na cor do nível, selo carimbado rotacionado, título, explicação e fonte+data em texto suave.
- **Bloco "já pagou"**: moldura vermelha com passos numerados (MED, boletim, senha).
- **Roteiro e alertas**: lista numerada oficial e lista de alertas antes de pagar.

## Estados e responsivo

Carregando (skeleton do carimbo com aria-busy no boot e na importação, sem salto de layout), vazio (antes da conferência), erro (preenchimento, com recuperação), sucesso (veredito), salvo/abrir/apagar, toast de confirmação, hover/focus/active com foco visível (`:focus-visible`), desabilitado estilizado, `prefers-reduced-motion` respeitado (sem rotação nem animação) e impressão limpa (resultado e fontes). Breakpoint em 640px empilha o cabeçalho e o botão-carimbo ocupa a largura. Gate: screenshots 1440×900, 768×1024 e 390×844 (inicial + resultado) olhados no nascimento e travados por regressão visual (`tests/visual/`), zero sobreposição/corte/overflow.
