# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Verificação guiada e 100% local da jornada do passaporte: domínio gov.br, login gov.br antes do formulário (novo fluxo da Polícia Federal de 14/12/2026), taxa comum de R$ 257,25 via PagTesouro/boleto e beneficiário Ministério da Justiça/Tesouro Nacional viram veredito carimbado, roteiro oficial e o que fazer se já pagou. PWA offline, tudo local, ferramenta educativa. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
