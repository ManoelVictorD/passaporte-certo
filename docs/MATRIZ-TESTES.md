# Matriz de testes por camada (baseline A65 + piso A81–A110)

Cada camada com ferramenta real e comando, ou N/A justificado por superfície inexistente (nunca por improbabilidade). Menção não conta: só entra o que roda e reprova. PWA estático 100% local, sem backend, login ou pagamento.

| Camada | Ferramenta real / comando / N/A |
| --- | --- |
| Unidade | Vitest — `npm test` (`tests/regras.test.js`, `tests/store-validators.test.js`: domínio, sinais, veredito, valor, adversarial) |
| Coverage com threshold (A81) | `npm run test:coverage` — Vitest + provider v8; medido no nascimento: linhas 100, branches 98,78, funções 100, statements 100; thresholds ratchet 99/98/99/99 em `vitest.config.js` (meta: manter ≥ medido) |
| Mutação (A83) | StrykerJS — `npm run test:mutation`, `stryker.conf.json` com `break` 73 (medido no nascimento: 73,11%, 446 mortos, 163 sobreviventes); workflow agendado semanal + manual (`.github/workflows/mutacao.yml`) |
| Componente/estados (A95) | `tests/ui-estados.test.js` (jsdom): sucesso golpe/oficial, carregando, vazio, erro, lista longa, texto extremo, payload XSS como texto |
| Integração | `avaliar` + relatório + store juntos; export/import JSON round-trip testado |
| Contrato/API | N/A — não há API; contrato interno é o esquema JSON de exportação, validado em `importarCasos`/`normalizarEntrada` |
| Sistema | Build Vite + Pages conferido ao vivo (HTTP 200, título, bundle, CSP, security.txt) |
| E2E/UI | `scripts/console-check.mjs` no Chromium headless: exemplo de golpe até o carimbo PARE, salvar, abrir salvo |
| Acessibilidade (A84) | axe-core no Chromium real — `npm run axe-check`, 3 viewports × inicial/resultado, falha em critical/serious, nenhuma regra desligada |
| Visual/regressão (A85/A94) | `npm run visual-check` — pixelmatch contra baselines versionadas `tests/visual/resultado-{desktop,tablet,mobile}.png` (1440×900, 768×1024, 390×844), tolerância 2% no CI justificada por antialiasing, overflow horizontal reprova |
| Performance (A86) | `npm run perf-budget` — gzip JS/CSS e HTML, tempo de carregamento e CLS medidos no Chromium, tetos ratchet no script |
| Gate visual completo (A96) | `npm run gate-visual` = console + axe + visual + performance, juntos e reprovando; job próprio no CI |
| Frescor de dados (A86) | `tests/frescor.test.js` + `npm run check:frescor` em workflow diário (`frescor-dados.yml`) — falha quando a validade das regras (18/03/2027) passa; fonte/data/validade declarados |
| innerHTML seguro (A87) | `scripts/sem-innerhtml.mjs` no lint + teste estático: zero `innerHTML`/`outerHTML`/`insertAdjacentHTML` |
| UI sem monolito (A88) | Teste estático: `main.js`/`ui.js`/`styles.css`/`index.html` ≤ 800 linhas (ideal ≤ 500) |
| Carga/estresse/soak/spike | N/A — site estático no GitHub Pages, sem servidor próprio nem processo longo; entradas absurdas têm teto e viram erro legível (testes) |
| SAST | Semgrep (ERROR bloqueia) + CodeQL security-extended no CI, SARIF no code scanning |
| DAST | OWASP ZAP baseline semanal contra o site ao vivo, falha com alerta HIGH (`zap.yml` + `scripts/zap-check.mjs`) |
| IAST | N/A — sem servidor para instrumentar |
| SCA | `npm audit`, Trivy, Dependency Review, Socket, SBOM CycloneDX, trava A36 de versões comprometidas |
| Secret scan | Gitleaks histórico completo com trava A51, TruffleHog verified/unknown, secret scanning + push protection |
| Fuzz (A46) | `npm run fuzz` — 4000 iterações, seed fixo, invariantes do veredito e dos parsers |
| Property-based | Invariantes geradas no fuzz (confere nunca com grave/atenção; Pix pessoa física/beneficiário outro sempre PARE; gov.br sempre oficial; já pagou sempre com passos) |
| Snapshot | Baselines visuais versionadas + textos exatos de veredito/relatório nos testes |
| Compatibilidade | JavaScript puro, APIs web estáveis, Chromium headless no CI |
| Responsivo/dispositivo | 3 viewports no gate visual, toque ≥ 44px, safe-area via `viewport-fit=cover`, zoom sem perda (layout fluido) |
| Offline/PWA | Service worker só com shell público; manifest instalável |
| Migração/dados | Chave de storage versionada (`passaporte-certo:casos:v1`); importação valida esquema e descarta campo estranho |
| Backup/restore | Export/import JSON testado round-trip |
| Caos/resiliência | Sem rede segue offline; storage indisponível degrada com mensagem, sem crash (testado) |
| Observabilidade | Uptime horário com issue; canário A49 plantado com trava (THREAT-MODEL §2.11); sem PII em log |
| Aceitação/UAT | Critérios do MVP: veredito carimbado sinal por sinal, roteiro oficial, bloco se-já-pagou (MED/BO), fonte+data por regra, nunca pede senha |
| Regressão | CI completo a cada push/PR; achado corrigido vira teste (A69) |
| Smoke | Uptime 200 + bundle + CSP; console-check a cada push |
| i18n | pt-BR completo (moeda, linguagem simples); sem outro idioma no escopo |
| Conformidade LGPD | Minimização: nenhum dado pessoal enviado; salvo só no aparelho, apagável/exportável pela pessoa |
| Pentest dedicado | `tests/pentest-dedicado.test.js` no `npm test` do CI: poluição de protótipo na importação JSON, arquivo gigante, app errado, flood de casos com teto, domínio hostil recusado na normalização, parâmetros de URL sem injeção de campo, storage adulterado sem quebra e round-trip saneado; DAST semanal e teste adversário interno (`docs/TESTE-ADVERSARIO.md`) seguem como camadas próprias |
| Firmware/HIL | N/A — sem firmware nem hardware |
| Testes antecipatórios (A109) | Metamórfico/diferencial no fuzz (invariantes), golden de relatório/veredito, combinatorial de sinais nos testes de regras; race/DST/proveniência/IA-eval/rollback = N/A por superfície inexistente (sem concorrência, sem datas de negócio, sem IA, sem release) |


GAPs abertos nesta data: nenhum (resolução ESP-14 2026-12-23, frente A da resolução integral; evidência executável citada em cada linha e na seção de resolução ao fim desta matriz).

## Resolução ESP-14, 2026-12-23 (frente A)

Linhas GAP fechadas nesta passada: 1 (Pentest dedicado), com teste
novo executável em `tests/pentest-dedicado.test.js` rodando no
`npm test` do CI contra a superfície real do app estático.
