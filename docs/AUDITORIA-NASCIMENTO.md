# Auditoria de nascimento — AUD-01 a AUD-09 (baseline A98–A106)

Gate de nascimento do lote 18/12/2026 (aprovado em 16/12/2026, row 3817). Vereditos sobre a árvore do commit de nascimento; o SHA exato é registrado no fechamento do lote (push novo invalida o veredito afetado — A78). Auditor que reprova corrige e re-verifica na mesma passada.

## AUD-01 Design/personalidade — PASSA

Identidade atribuída: documento oficial/carimbo — papel marfim `#f6f1e3`, azul celeste profundo `#0b3d66`, carimbo vermelho `#b3231b`, campos numerados, linha pontilhada, selo circular. Folha de contato contra os vizinhos recentes: `cnh-no-prazo` = placa verde sobre asfalto grafite com faixa amarela e linha do tempo; `nao-compartilha-tela` = celular noturno roxo-ameixa com balões verde-limão. Diferenciação estrutural, não troca de cor: aqui a página é um formulário de repartição e o veredito é um carimbo rotacionado de borda dupla — sem placa, sem linha do tempo, sem grade de cards, sem gradiente. Paleta Armadaine ausente por trava em teste; nenhum brasão/marca oficial imitado.

## AUD-02 Layout visual — PASSA

Screenshots desktop 1440×900, tablet 768×1024 e mobile 390×844 (inicial + resultado do exemplo de golpe; baselines em `tests/visual/`) **olhados** um a um: zero sobreposição, zero corte de texto/botão, zero overflow horizontal (reprovado por script), carimbo legível nos três, selos de sinal sem encostar no título. Português conferido no render.

## AUD-03 UX/navegação/responsivo — PASSA

Tarefa principal executada: contar o que viu (domínio, login, cobrança, beneficiário, valor, promessas, já pagou) → carimbo do veredito → sinal por sinal → roteiro oficial → salvar/abrir salvo (console-check percorre exemplo→salvar→abrir). Exemplo de golpe em um toque. Erro de preenchimento volta com lista legível, sem beco sem saída. Mobile não é desktop encolhido: cabeçalho empilha, botão-carimbo ocupa a largura, alvos ≥ 44px.

## AUD-04 Acessibilidade/performance visual — PASSA

Axe-core no Chromium real, 3 viewports × tela inicial e resultado, zero violação critical/serious e nenhuma regra desligada (contraste incluído). Rótulos/`fieldset`+`legend` em todos os campos, `aria-live` no resultado, foco visível, toque ≥ 44px, `prefers-reduced-motion` respeitado (sem rotação do carimbo). Performance medida: JS+CSS gzip 10,0 KB (teto 15 KB), HTML gzip 3,1 KB (teto 6 KB), CLS 0,0456 (teto 0,1), carregamento local dentro do teto de 3 s — `scripts/performance-budget.mjs`.

## AUD-05 Front-end — PASSA

Estado derivado do núcleo puro `avaliar()`; salvos relidos do storage a cada renderização. Zero `innerHTML` (trava no lint + teste), zero `fetch` (o domínio conferido nunca é acessado, travado em teste), zero mensagem de console no fluxo completo (A39), arquivos de UI abaixo de 500 linhas. Erro de storage/clipboard/importação degrada com mensagem, sem tela branca. 53 testes verdes, coverage linhas 100 / branches 98,78 / funções 100 / statements 100 com thresholds ratchet.

## AUD-06 Back-end — N/A por superfície inexistente

Sem servidor, API, banco, login ou pagamento: PWA estático 100% local. A validação que existiria no servidor vive no núcleo puro com testes adversariais e fuzz de 4000 iterações.

## AUD-07 Full-stack — N/A por superfície inexistente

Sem integração cliente-servidor. O contrato interno (JSON de exportação) é validado na importação com round-trip testado e descarte de campo estranho.

## AUD-08 Arsenal/referências — PASSA

Cadeia referência→decisão→evidência em `docs/ARSENAL-2026-12-18.md`: documento/carimbo → identidade; tokens → `:root`; axe/Playwright/Stryker → gates; PF/gov.br/Banco Central → regras com fonte+data. Sem bolha temática: o produto é antifraude de serviço público, fora do eixo IA/LGPD/Cybersecurity como vitrine.

## AUD-09 Cético independente — PASSA

Refutação tentada sobre a evidência bruta: jornada oficial completa não carimba PARE; cada cobrança de golpe sozinha carimba PARE; domínio `gov.br.evil.exemplo` não passa como oficial; valor na borda (257,24 grave / 257,25 ok) conferido; XSS em rótulo salvo vira texto; importação gigante recusada antes de ler; parâmetro de URL forjado ignorado; canário A49 plantado em 18/12/2026 e conferido por leitura de arquivo (URL nunca acessada). Nenhuma ressalva restante no nascimento.
