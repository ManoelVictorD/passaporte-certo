# Especialistas por disciplina — passaporte-certo (A110/F93)

Camada adicional aos 9 auditores AUD-01–09 e à auditoria mecânica: nenhum substitui o outro, ambos crescem, nada diminui (Manoel, 17/12/2026 09:22). Achado de especialista que vira critério geral entra também no auditor/detector correspondente na mesma passada.

**Amarração:** vereditos sobre a árvore do commit de nascimento do lote 18/12/2026; o SHA exato é registrado no fechamento do lote (push novo invalida o veredito afetado — A78).
**Evidência local desta passada:** 53 testes verdes, coverage linhas 100 / branches 98,78 / funções 100 / statements 100, lint, typecheck checkJs, fuzz 4000 iterações, build, console zero, axe 0 critical/serious nos 3 viewports, regressão visual com baselines olhadas, performance dentro do budget, canário A49 plantado.
Referência (arsenal/skill da disciplina + baseline A1–A110) → decisão → evidência em cada linha; departamento sem superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência → decisão → evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | Dor real 16/12 (formulário novo PF 14/12 + golpe de Pix/"vaga") → verificação guiada da jornada inteira com veredito carimbado, roteiro oficial e bloco se-já-pagou |
| ESP-02 | Arquitetura de software | PASSA | Núcleo puro `src/lib` (regras/validadores/relatório) + UI DOM textContent + PWA; domínio conferido nunca acessado |
| ESP-03 | UX/UI/design system | PASSA | Identidade documento/carimbo com tokens versionados, estados completos, relatório copiável coerente com a UI |
| ESP-04 | Front-end | PASSA | JS com typecheck checkJs, sem innerHTML/fetch, console zero, coverage incluindo a UI |
| ESP-05 | Back-end/API | N/A | Sem servidor/API/banco: superfície inexistente; o aplicável (validação local, contratos internos) está em ESP-02/11/14 |
| ESP-06 | Dados/BI | PASSA | Regra com fonte nomeada/data/validade e workflow agendado de frescor diário que falha quando vence |
| ESP-07 | Mobile | PASSA | PWA instalável responsiva 390px, SW shell network-first versionado, toque ≥ 44px |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware/hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages + CI com ZAP/CodeQL/Semgrep/Trivy/SBOM/uptime; custo zero |
| ESP-11 | Segurança ofensiva | PASSA | Domínio imitador, valor isca, XSS em salvo, importação gigante e URL forjada atacados em teste (`docs/TESTE-ADVERSARIO.md`) |
| ESP-12 | Segurança defensiva/AppSec | PASSA | CSP restritiva, frame-buster, actions pinadas por SHA + actions.lock, canário A49 plantado com trava |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | Dados só no aparelho; importação/exportação locais com teto e revalidação; nunca pede senha |
| ESP-14 | QA/testes todas camadas | PASSA | Fuzz, mutação com break, coverage ratchet, regressão visual, axe, matriz por camada (`docs/MATRIZ-TESTES.md`) |
| ESP-15 | Performance | PASSA | Budget medido (JS+CSS gzip 10,0 KB/teto 15 KB, CLS 0,0456) e gate visual 3 viewports |
| ESP-16 | Acessibilidade | PASSA | Axe 0 critical/serious, foco visível, rótulos/legend, reduced-motion |
| ESP-17 | Código limpo/higiene | PASSA | Lint + typecheck checkJs reais, UI ≤ 500 linhas, sem código morto do modelo (grep de resíduo limpo) |
| ESP-18 | Documentação/DX | PASSA | README, DESIGN, arquitetura, matriz, teste adversário, auditoria de nascimento/especializada, arsenal |
| ESP-19 | Release/supply chain | PASSA | Lock com integrity, SBOM CycloneDX, actions pinadas + actions.lock, Dependabot com cooldown |
| ESP-20 | Observabilidade/incidente | PASSA | Uptime horário com issue, canário A49, plano de incidentes; sem telemetria externa |
| ESP-21 | Dados/ML/IA | N/A | Sem modelo/ML/IA própria: superfície inexistente; veredito determinístico auditável |

Canário A49: plantado em 18/12/2026, presente em README.md e THREAT-MODEL.md, conferido por leitura de arquivo; URL nunca acessada.

## Varredura semanal 21/12/2026: correção de CLS (ESP-04/ESP-15)

Vereditos amarrados ao HEAD novo desta correção (o commit que introduz
esta seção, sobre `9515f9c974a8`); o histórico acima fica intacto.
Achado da captura 05:30 no Pages: CLS celular 390px de 0,112 (teto
0,1). Causas raiz: a fonte embutida chegava depois da primeira
pintura e o fallback `system-ui`, cerca de 4% mais largo que a
Liberation Sans, fazia o cabeçalho e o título de seção quebrarem uma
linha a mais; o skeleton do resultado era mais alto que o estado
vazio final e a lista de salvos nascia vazia. Correção na raiz, sem
esconder conteúdo: preload das duas fontes no `index.html`, Arial
(metricamente compatível com Liberation) antes de `system-ui` no
corpo, fallback de título com `size-adjust: 94%` em
`src/styles.css` e estados vazios estáticos idênticos aos que o JS
monta. Regressão nomeada em
`tests/regressao-cls-mobile-2026-12-21.test.js`. Medição local
servindo a interface real com atraso de JS e fonte reproduzindo o
Pages (playwright-core, 1440/768/390): antes
0,0000/0,0005/0,0456 no atraso local (0,112 no Pages), depois
0,0000/0,0000/0,0000, console zero, overflow horizontal zero,
screenshot celular olhado, suíte verde e budget com CLS 0.

| ID | Departamento | Veredito semanal | Evidência |
|---|---|---|---|
| ESP-04 | Front-end | PASSA após correção | preload de fonte, fallback metricamente compatível e estados iniciais estáveis, regressão `tests/regressao-cls-mobile-2026-12-21.test.js`, CLS 0,0000 nas três larguras |
| ESP-15 | Performance | PASSA após correção | CLS celular 0,112 no Pages para 0,0000 medido local com atraso, budget em `scripts/performance-budget.mjs` com CLS 0 |

## Re-verificação ESP-15 em 2026-12-21 16:30 (frente A)

Veredito ESP-15 (Performance): PASSA, re-medido sobre o HEAD
`6cfe45a5fd72b96572947b8982ef1ee37e4e3445` (o commit desta seção o sucede sem mudar interface).
A correção de CLS registrada acima já estava no remoto; nesta passada
ela foi conferida de novo, sem nova mudança de código. Achado
original: CLS de 0,112 no celular 390px na captura das 05:30, teto de 0,1. Medição nova servindo os
arquivos desse HEAD em Chromium headless (playwright-core), com
atraso de 600 ms em JavaScript e fonte para reproduzir a chegada
assíncrona, somando as entradas de layout-shift sem entrada recente
da pessoa: 0,0000 em 1440px, 0,0000 em 768px e 0,0169 em 390px (um deslocamento com o atraso de 600 ms, abaixo do teto de 0,1). Regressão nomeada em
`tests/regressao-cls-mobile-2026-12-21.test.js`, que trava a reserva
de altura do conteúdo assíncrono.

## ESP-01 Produto, passada de 29/12/2026

Base relida no remoto antes da edição: `1ec38d4750d0` (`1ec38d4750d030766ce9eb8f29b73cbe8954e851`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: teste de porta falsa com funcionalidade candidata específica deste produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada da porta ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, perfil e amostra alvo como estimativa, as quatro perguntas abertas, critério para resposta inválida fora das curvas, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo somente como referência de percepção e decisão cruzada com custo, margem e teste real de compra. Nenhum número, demanda, amostra ou preço inventado como fato; estimativa declarada como estimativa e coleta não executada registrada como tal. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada ESP-08 a ESP-14 de 2026-12-30 (13:30, frente A, práticas A196)

Base relida no remoto antes da edição: `9ca3ecdcedc00266dc76c760e976ea1036b42627`. ESP-10 PASSA em `docs/SLO.md` com queima em múltiplas janelas da
página de verificação. ESP-12 PASSA em `SECURITY.md`: causa raiz do
alerta CodeQL em `scripts/format-check.mjs` e da classe orientação
errada como falha. ESP-13 PASSA em `PRIVACY.md` sobre as respostas
da jornada e o relatório compartilhado. ESP-14 PASSA em
`tests/pares-a196.test.js`, pares dos sinais do veredito com a
invariante de nunca conferir com sinal grave. ESP-08 N/A: PWA
estático sem aplicativo desktop para macOS. ESP-09 N/A: sem
dispositivo. ESP-11 N/A: sem servidor nem rota que mude estado.
Sem declaração de conformidade integral da frota.

## ESP-15 a ESP-21 (2026-12-31)

O golpe mira quem quer tirar passaporte: site falso cobra Pix por
vaga que nao existe. A verificacao guiada carimba o veredito sinal a
sinal antes do pagamento. Matriz desta passada:

| Pratica | Veredito | Evidencia |
| --- | --- | --- |
| ESP-15 imagem responsiva | N/A | busca executada: img aparece so em comentario e payload de teste adversarial; nenhuma imagem de conteudo na pagina |
| ESP-16 titulo por vista | PASSA | index.html pergunta se o site do passaporte e oficial ou golpe; jornada em tela unica |
| ESP-17 excecao nao ignorada | PASSA | arquivo ilegivel do check-links justificado no lugar; nenhuma outra captura vazia na varredura |
| ESP-18 ambiente documentado | PASSA | .env.example novo com endereco de conferencia e navegador; protecao de .env no .gitignore |
| ESP-19 revisao de dependencia | PASSA | dependency review so em pull_request, fail-on-severity high, action fixada por SHA |
| ESP-20 alerta acionavel | PASSA | criterio de chamado proprio em docs/SLO.md para a pagina publicada |
| ESP-21 esquema de dados de modelo | N/A | sem treino, inferencia ou biblioteca de modelo; sinais e veredito sao regras escritas |

Nenhum dado de quem verifica sai do navegador, e o ambiente
documentado nao pede credencial alguma: so o endereco usado nas
conferencias e o navegador delas. O carimbo de oficial ou golpe
nasce de sinais conferiveis um a um, nao de classificacao aprendida
de exemplos.
