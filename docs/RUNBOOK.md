# RUNBOOK de operação: Passaporte Certo

Procedimento operacional derivado do README, dos workflows,
do SLO, do plano de rollback e da resposta a incidentes deste
repositório (ESP-20, registrado em 2026-12-23). Nada aqui
substitui esses documentos; em conflito, eles vencem.

## O que é

Esse site do passaporte é oficial ou é golpe? Em 14/12/2026 a Polícia Federal lançou o novo formulário de pedido de passaporte integrado ao gov.br, com login antes do preenchimento. Junto com a novidade, sites e anúncios falsos cobram por Pix para pessoa física ou empresa qualquer e vendem "vaga" que não existe. O Passaporte Certo é a verificação guiada da jornada inteira: você conta o que viu e r

## Subida e verificação local

Comandos documentados no README:

```bash
npm ci
npm run dev        # desenvolvimento (Vite)
npm test           # testes (Vitest)
npm run build      # build de produção em dist/
npm run gate-visual # console zero + axe + regressão visual + performance (precisa do build servido)
npm ci --ignore-scripts
npm run dev
```

Antes de publicar: suíte de testes verde, CI verde no HEAD
novo e página publicada conferida como visitante (título,
conteúdo e console sem erro).

## Saúde e monitoramento

Workflows que guardam a operação:
- `canary-trava.yml` (Canary trava (A49)): agendado, push, pull request, manual
- `ci.yml` (CI): push, pull request
- `frescor-dados.yml` (Frescor de dados): agendado, manual
- `mutacao.yml` (Mutação (Stryker)): agendado, manual
- `pages.yml` (Deploy Pages): push, manual
- `release.yml` (release): push
- `scorecard.yml` (Scorecard): agendado, push
- `secret-scan.yml` (Secret scan (TruffleHog)): agendado, push, pull request, manual
- `uptime.yml` (Monitoramento (uptime)): agendado, manual
- `zap.yml` (ZAP DAST): agendado, manual

Alvos do SLO (`docs/SLO.md`):
- de erro mensal de 1% das verificações de uptime (quando há uptime).

Sinal de problema: workflow vermelho no HEAD, página fora do
ar ou conteúdo divergente do publicado. A primeira ação é
confirmar o sintoma na página publicada e no último run do
workflow, sem republicar por cima no escuro.

## Incidente

Registrar o incidente com horário, sintoma, causa e correção;
a correção entra na mesma passada, com teste que reprova se o
problema voltar, e a página é conferida de novo ao vivo.

## Rollback

- 1. Identifique a última release/tag boa (GitHub Releases).
- 2. Restaure o artefato dela (Pages: redeploy do commit da tag;
- serviço: imagem/binário da release) sem tocar dado do usuário.
- 4. Registre causa e correção no CHANGELOG antes de nova release.
- Drill: exercitar este roteiro a cada release maior.

Caminho curto: voltar para a última release boa conhecida,
republicar pelo workflow normal, conferir a página ao vivo e
só então corrigir a causa com calma. Nunca forçar histórico
nem apagar release sem registro.

## Contatos

- Dúvida de uso: abra uma issue de melhoria/pergunta pelos templates.
- Segurança: siga o SECURITY.md (nunca issue pública com detalhe explorável).
- Como reportar
- Crédito a quem reportou, se a pessoa quiser.

Mantenedor: Manoel Victor Duarte (conta ManoelVictorD no
GitHub). Vulnerabilidade: seguir o `SECURITY.md` do repo.
A URL do canário de segurança nunca deve ser acessada.
