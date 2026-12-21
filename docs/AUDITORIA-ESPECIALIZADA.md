# Auditoria especializada — AUD-01 a AUD-09 (baseline A98–A106)

Gate de nascimento do lote 18/12/2026 (aprovado em 16/12/2026, row 3817), sobre a árvore do commit de nascimento; o SHA exato é registrado no fechamento do lote (push novo invalida o veredito afetado — A78). Detalhe em `docs/AUDITORIA-NASCIMENTO.md`. Auditor que reprova corrige e re-verifica na mesma passada.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Documento oficial/carimbo (papel marfim, azul celeste profundo, carimbo vermelho, campos numerados) contra vizinhos cnh-no-prazo (placa/asfalto) e nao-compartilha-tela (celular noturno): diferenciação estrutural, anti-padrão IA ausente, paleta Armadaine proibida em teste, sem brasão imitado |
| AUD-02 Layout visual | PASSA | Screenshots desktop 1440×900, tablet 768×1024 e mobile 390×844 (inicial + resultado) olhados; rubrica: zero sobreposição, zero corte, zero overflow horizontal no gate visual |
| AUD-03 UX/navegação | PASSA | Percurso contar o que viu → carimbo → sinal por sinal → roteiro → salvar/abrir exercitado no console-check; estados carregando (skeleton aria-busy), vazio com próxima ação e erro com recuperação testados |
| AUD-04 Acessibilidade/performance | PASSA | Axe-core 0 violações critical/serious nos 3 viewports (inicial + resultado); performance JS+CSS gzip 10,0 KB (teto 15 KB), HTML 3,1 KB (teto 6 KB), CLS 0,0456 |
| AUD-05 Front-end | PASSA | Console zero no fluxo completo, zero innerHTML e zero fetch (travas em teste), 53 testes verdes, coverage 100/98,78/100/100, UI abaixo de 500 linhas, payload XSS como texto |
| AUD-06 Back-end | N/A | Superfície inexistente: sem servidor, API, banco, login ou pagamento (PWA estático 100% local); validação no núcleo puro com testes adversariais e fuzz |
| AUD-07 Full-stack | N/A | Superfície inexistente: sem integração cliente-servidor; contrato interno de exportação JSON validado na importação com round-trip testado |
| AUD-08 Arsenal/referências | PASSA | Referência→decisão→evidência em `docs/ARSENAL-2026-12-18.md` (documento/carimbo, tokens, axe/Playwright/Stryker, fontes PF/gov.br/Banco Central) |
| AUD-09 Cético independente | PASSA | Refutação registrada em `docs/AUDITORIA-NASCIMENTO.md`: bordas de domínio/valor/cobrança reexecutadas, XSS vira texto, importação gigante recusada, URL forjada ignorada, canário A49 plantado e conferido por leitura (URL nunca acessada) |

## Passada cética independente — 18/12/2026 (auditoria das 05:30)

Auditor diferente do construtor, sem herdar veredito, sobre a demo ao
vivo (https://manoelvictord.github.io/passaporte-certo/) e o HEAD
`3304a78`. Capturas frescas desktop 1440, tablet 768 e mobile 390
olhadas com rubrica (sobreposição, fora de card, corte, overflow,
colisão de rótulo, contraste, identidade): zero achado geométrico,
overflow horizontal 0 nos três tamanhos, axe-core 0 violações nos três
tamanhos ao vivo e no gate local. Console: 0 mensagens no fluxo
completo local (`console-check`: exemplo de golpe, salvar, abrir);
ao vivo, a única mensagem foi o service worker tentando rede fora da
interceptação da captura — `sw.js` ao vivo responde 200, não é defeito
do app. Suíte completa: 53/53 testes. Tentativas de refutação:
domínio `*.gov.br.evil.com` e `x.gov.br@evil.com` caem em grave,
homógrafo Unicode não vira "confere", valor infinito é recusado,
importação valida forma e tamanho, nenhum `innerHTML`/`fetch` no
código, preenchimento incompleto devolve erro legível sem quebrar.
Identidade documento/carimbo distinta do vizinho de lote
(simples-hibrido, livro-caixa uva/laranja): sem gêmeo, sem padrão IA.
Melhoria aplicada nesta passada: toast vazio fora da tela agora é
`visibility: hidden` (a caixa vazia vazava em captura de página
inteira). Vereditos AUD-01 a AUD-09: os mesmos da tabela acima,
re-verificados nesta passada; AUD-06/07 seguem N/A por superfície
inexistente (sem servidor, API ou integração cliente-servidor).

## AUD-04 na varredura semanal de 21/12/2026

AUD-04 acessibilidade e performance: PASSA após correção no HEAD novo
desta passada. A captura 05:30 mediu CLS celular 0,112 (teto 0,1) no
Pages: troca de fonte tardia com fallback mais largo encolhendo
cabeçalho e título de seção, skeleton do resultado mais alto que o
estado vazio e lista de salvos nascendo vazia. Correção com preload
das fontes, fallback metricamente compatível (Arial antes de
`system-ui`, título com `size-adjust: 94%`) e estados vazios
estáticos idênticos aos do JS; regressão em
`tests/regressao-cls-mobile-2026-12-21.test.js` e remedição local com
atraso de JS e fonte: CLS 0,0000 em 1440/768/390, console zero e
overflow zero.
