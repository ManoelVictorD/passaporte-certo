# Passaporte Certo

**Esse site do passaporte é oficial ou é golpe?** Em 14/12/2026 a Polícia Federal lançou o novo formulário de pedido de passaporte integrado ao gov.br, com login antes do preenchimento. Junto com a novidade, sites e anúncios falsos cobram por Pix para pessoa física ou empresa qualquer e vendem "vaga" que não existe. O Passaporte Certo é a verificação guiada da jornada inteira: você conta o que viu e recebe o veredito carimbado, sinal por sinal.

Site: https://manoelvictord.github.io/passaporte-certo/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/resultado-desktop.png)

## O que ele faz

- **Conferência guiada 100% local e offline:** domínio do site (tem que terminar em gov.br), login gov.br antes do formulário, forma de cobrança (PagTesouro/boleto do sistema × Pix para pessoa/empresa), beneficiário (Ministério da Justiça / Tesouro Nacional, CNPJ iniciado em 00.394.494), valor cobrado (taxa comum de R$ 257,25) e promessas típicas de golpe ("vaga" vendida, senha pedida fora do gov.br, urgência, dados por conversa).
- **Veredito carimbado:** "PARE — sinais de golpe", "CONFIRA ANTES DE PAGAR" ou "SINAIS OFICIAIS CONFEREM", com cada sinal explicado e a fonte + data da regra.
- **Roteiro oficial passo a passo:** do login gov.br ao comparecimento no posto da Polícia Federal.
- **Se já pagou:** MED no banco, boletim de ocorrência, guarda de comprovantes, troca de senha do gov.br e como refazer o pedido só pelo canal oficial.
- **Conferências salvas só no aparelho**, com export/import JSON, resumo copiável e impressão/PDF.
- **Nunca pede senha, nunca coleta dados, nunca acessa o endereço conferido** — o domínio digitado é só texto analisado localmente. Não é site oficial e não tem vínculo com a Polícia Federal ou o gov.br.

Diferente de validadores de linha digitável de boleto, aqui a conferência é da jornada inteira do pedido: site, login, cobrança, beneficiário, valor e promessas.

## Regras e fontes (conferidas em 18/12/2026)

- **Formulário novo com login antes:** Polícia Federal — novo formulário integrado ao gov.br, lançado em 14/12/2026.
- **Taxa comum de R$ 257,25:** Polícia Federal / PagTesouro — PagTesouro ou boleto gerado pelo próprio sistema.
- **Beneficiário oficial:** Ministério da Justiça / Tesouro Nacional, CNPJ iniciado em 00.394.494.
- **Domínio oficial:** gov.br. **"Vaga" não se vende:** agendamento só no sistema oficial, após a taxa.
- **Já pagou Pix em golpe:** Banco Central — MED pelo próprio banco, o quanto antes; boletim de ocorrência na Polícia Civil.

Cada regra vive em `src/lib/dados.js` com fonte, data e validade (frescor até 18/03/2027): vencida a validade, o teste de frescor e o workflow diário falham até as fontes serem reconferidas.

## Rodar localmente

Requer Node ≥ 24.24.0.

```bash
npm ci
npm run dev        # desenvolvimento (Vite)
npm test           # testes (Vitest)
npm run build      # build de produção em dist/
npm run gate-visual # console zero + axe + regressão visual + performance (precisa do build servido)
```

## Segurança

CSP restritiva via meta, zero `innerHTML` (DOM só com `createElement` + `textContent`), nenhum `fetch` no app (o domínio conferido nunca é acessado), service worker que só cacheia o shell público, CI com Gitleaks, TruffleHog, CodeQL, Semgrep, Trivy, ZAP, Scorecard e actions fixadas por SHA. Vulnerabilidades: ver [SECURITY.md](SECURITY.md). Modelo de ameaças em [THREAT-MODEL.md](THREAT-MODEL.md); matriz de testes em [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).

### Canário (baseline A49)

- **Canary token (A49) plantado em 18/12/2026:** https://yj1adq59v6x2pmx7y3z0h0ef6.canarytokens.com/ —
  tripwire de detecção (web bug, memo conforme o repositório); se
  alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca
  acessada por nós; a trava `canary-trava` confere a presença aqui e
  no THREAT-MODEL sem acessar a URL.

## Licença

MIT — ver [LICENSE](LICENSE).

## Como usar

```bash
npm ci --ignore-scripts
npm run dev
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
