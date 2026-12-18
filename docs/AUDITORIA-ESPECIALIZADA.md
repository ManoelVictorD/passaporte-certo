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
