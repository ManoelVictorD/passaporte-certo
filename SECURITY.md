# Política de segurança — Passaporte Certo

## Escopo

Este repositório e o site publicado em https://manoelvictord.github.io/passaporte-certo/ — PWA estático 100% local, sem servidor, sem login e sem coleta de dados. Vulnerabilidade aqui inclui também **orientação errada que tranquilize uma vítima** (veredito "confere" para jornada de golpe, roteiro ou valor incorreto): trate como falha de segurança e reporte do mesmo jeito.

## Como reportar

Use o **Private Vulnerability Reporting** deste repositório (aba Security → Report a vulnerability) ou escreva para victorduarterabelo@gmail.com. Não abra issue pública com detalhe explorável antes da correção. Inclua: o que encontrou, como reproduzir e o impacto que enxerga.

## Compromissos

- Primeira resposta em até 7 dias corridos.
- Correção priorizada sobre qualquer funcionalidade nova; achado corrigido vira teste de regressão.
- Crédito a quem reportou, se a pessoa quiser.
- Nenhuma retaliação nem exigência de sigilo além do tempo de correção.

## Versões suportadas

A versão publicada no GitHub Pages (branch `main`) é a única suportada.

## Análise de causa raiz de vulnerabilidade (A196, ESP-12)

Registro vivo no padrão SSDF RV.3 (NIST SP 800-218): vulnerabilidade
confirmada ganha causa registrada além do sintoma, causas são
relidas ao longo do tempo em busca de padrão, o restante do
software é revisado em busca de semelhante da mesma classe com
correção proativa e o processo muda quando a causa puder voltar.

Caso já confirmado neste repositório: alerta CodeQL aberto corrigido em `scripts/format-check.mjs` (commit 6020efa). Causa raiz registrada:
o verificador de formato aceitava caminho sem confinamento à raiz, e orientação errada também é tratada aqui como falha de segurança, então ferramenta local sem cerca é classe vigiada. Varredura de semelhantes feita a partir dele: scripts vizinhos que leem arquivos foram relidos pelo mesmo padrão e as regras de veredito foram reconferidas contra sinal grave virando confere.
Mudança de processo para a causa não voltar: script novo com caminho nasce confinado e com teste de recusa; regra de veredito nova entra com caso grave conhecido antes de publicar. Toda
correção nova de vulnerabilidade entra neste registro no mesmo
commit da correção, com classe, causa, alcance da varredura e
teste de regressão nomeado; correção sem causa registrada não
fecha o caso.
