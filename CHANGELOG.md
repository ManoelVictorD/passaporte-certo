# Changelog

## [Não publicado]

### Corrigido
- CLS celular da varredura semanal de 21/12/2026 (0,112 no Pages):
  preload das fontes embutidas, fallback metricamente compatível
  (Arial antes de system-ui, título com size-adjust) e estados
  vazios estáticos idênticos aos do JS; CLS medido 0,0000 em
  1440/768/390, com regressão nomeada.

### Adicionado
- Elevações ESP-01–21 aplicadas (especialistas 2026-12-18): documentação de produto/arquitetura/privacidade/SLO/rollback, release fechada com SBOM e atestação, acessibilidade de teclado, lint/format reais e dependências vigiadas.

## 1.0.1 — 2026-12-18

- Regressão automatizada do toast vazio invisível (parecer ESP-14 de
  18/12): a correção da auditoria tinha sido só CSS+doc, sem trava.
  `tests/ui-estados.test.js` agora aplica as regras reais de
  `#toast`/`#toast.visivel` do `styles.css` e confere o estilo
  computado (vazio sem `.visivel` = `visibility: hidden`; com texto
  e `.visivel` = `visible`; ao esconder, volta a `hidden`) — o teste
  reprova no CSS anterior à correção.

## 1.0.0 — 2026-12-18

Nascimento completo (lote GitHub 18/12/2026, aprovado em 16/12/2026):

- Verificação guiada local da jornada do passaporte: domínio gov.br, login gov.br antes do formulário (novo fluxo da Polícia Federal de 14/12/2026), cobrança PagTesouro/boleto × Pix para pessoa/empresa, beneficiário Ministério da Justiça / Tesouro Nacional (CNPJ 00.394.494…), taxa comum de R$ 257,25 e promessas de golpe ("vaga", senha fora do gov.br, urgência, dados por conversa) — fonte e data em cada regra.
- Veredito carimbado (PARE / CONFIRA / SINAIS CONFEREM), roteiro oficial passo a passo e bloco "se já pagou" (MED, boletim de ocorrência, troca de senha).
- Identidade própria: documento oficial/carimbo — papel marfim, azul celeste profundo, carimbo vermelho de conferência, campos numerados de formulário.
- PWA offline, tudo local; conferências salvas no aparelho com export/import JSON, resumo copiável e impressão. O domínio conferido nunca é acessado; a página nunca pede senha.
- Piso de nascimento: coverage com threshold medido, mutação agendada com break, axe, regressão visual 3 viewports, performance budget, frescor de dados com validade, zero innerHTML, gate visual completo, canário A49 plantado e auditoria AUD-01–09.
