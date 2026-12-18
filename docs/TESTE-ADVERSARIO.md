# Teste adversário — Passaporte Certo (baseline A21/A54)

Tentativas de quebrar o veredito e a interface antes da publicação, com o resultado esperado conferido em teste automatizado ou no gate:

1. **Domínio que imita o oficial** (`passaporte-gov-agendamento.exemplo`, `gov.br.evil.exemplo`): sinal grave de domínio, veredito PARE — `tests/regras.test.js`.
2. **Jornada oficial completa** (gov.br + login antes + PagTesouro + beneficiário oficial + R$ 257,25): carimbo CONFERE, zero grave/atenção — testado.
3. **Cada cobrança de golpe sozinha** (Pix pessoa física, Pix empresa, cartão em site qualquer): PARE mesmo com todo o resto oficial — testado + invariante no fuzz.
4. **Valor isca** (abaixo de R$ 257,25 com "desconto"): grave; valor acima: atenção; borda 257,24/257,25/257,251 conferida — testado.
5. **XSS em rótulo salvo/importado** (`<img onerror>`): vira texto, nenhum elemento criado — `tests/ui-estados.test.js`; trava de `innerHTML` no lint.
6. **Importação maliciosa**: JSON estranho, gigante (>200 mil caracteres, recusado antes de ler) ou com chaves extras — erro legível ou descarte, nunca exceção — `tests/store-validators.test.js`.
7. **Entrada absurda** (opções fora da lista, valor NaN/negativo/texto/enorme, domínio lixo): erro legível ou sinal de atenção, nunca exceção — testado + fuzz de 4000 iterações.
8. **Storage corrompido ou cheio**: lista vazia / erro legível, tela íntegra — testado.
9. **Texto extremo e lista longa de salvos**: 20 casos com rótulo de 80 caracteres sem quebrar layout — testado (jsdom) + overflow reprova no gate visual.
10. **Parâmetro de URL forjado** (`?valor=1`, `?veredito=confere`): ignorado — só `exemplo=1` é aceito e nenhum parâmetro muda regra ou veredito — testado.
11. **O app acessando o domínio conferido**: proibido por construção (sem `fetch`/XHR no código) e travado em teste estático.
