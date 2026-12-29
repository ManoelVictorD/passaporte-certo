# Produto — Passaporte Certo

Verificação guiada e 100% local da jornada do passaporte: domínio gov.br, login gov.br antes do formulário (novo fluxo da Polícia Federal de 14/12/2026), taxa comum de R$ 257,25 via PagTesouro/boleto e beneficiário Ministério da Justiça/Tesouro Nacional viram veredito carimbado, roteiro oficial e o que fazer se já pagou. PWA offline, tudo local, ferramenta educativa.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## Teste de porta falsa e sensibilidade de preço, 29/12/2026

### Teste de porta falsa

Funcionalidade candidata, ainda sem demanda provada: conferência por foto do anúncio ou da tela que a pessoa viu, marcando no próprio aparelho os sinais de golpe encontrados no texto. Ponto de entrada real, no lugar onde a necessidade aparece: início da verificação guiada pública, antes de responder sinal por sinal sobre domínio, login e taxa, sugerindo disponibilidade sem afirmar que já existe. Hipótese declarada antes de qualquer exposição: quem recebeu o anúncio quer mostrar a tela em vez de descrever de memória o que viu. Limiar de decisão definido antes da exposição: construir somente se, numa janela de 21 dias, os pedidos de aviso forem pelo menos 30 e superarem metade dos cliques registrados, com expostos, cliques e pedidos de aviso contados na janela e anotados nesta seção antes de decidir. O clique leva a aviso honesto de que ainda não existe, com pedido de aviso opcional, sem cobrar por algo inexistente e sem coletar dado além do pedido. Registro do resultado: não executado até 29/12/2026, nenhum número de expostos, cliques ou pedidos aparece afirmado; quando a janela rodar, hipótese, limiar, contagens e decisão tomada entram nesta seção. Retirada: a porta sai do lugar de exposição ao fim da janela, construída ou não a funcionalidade, e não fica no ar como promessa.

### Sensibilidade de preço de Van Westendorp

Decisão de preço ainda sem faixa provada. Conceito precificado, declarado antes da coleta: pacote educativo para empresa e escola treinarem funcionários e alunos a reconhecer site falso de passaporte e de serviço público. Unidade de cobrança: reais por turma treinada, com material do roteiro oficial e da conferência guiada. Perfil de quem responde: responsável por treinamento em empresa e escola, e agência que orienta viajante de primeira viagem. Tamanho da amostra planejado: estimativa de planejamento: 25 respostas válidas antes de ler qualquer faixa. As quatro perguntas abertas, nesta ordem de leitura: a que preço isso seria barato demais, a ponto de duvidar da qualidade; a que preço seria barato; a que preço seria caro; a que preço seria caro demais para considerar. Resposta fora da ordem crescente entre as quatro conta como inválida, registrada com o motivo e fora das curvas, pelo critério declarado aqui antes da coleta. Com as respostas válidas, as curvas acumuladas das quatro respostas definem a faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; o ponto de indiferença e o ponto ótimo entram somente como referência de percepção, nunca como demanda provada. A decisão final cruza a faixa com custo, margem e teste real de compra antes de qualquer preço publicado. Registro: coleta não executada até 29/12/2026; conceito, unidade, perfil e amostra planejada ficam registrados aqui, e respostas inválidas, curvas, os quatro pontos e a decisão tomada entram nesta seção quando a coleta rodar. Nenhum preço, demanda ou resultado fica afirmado sem essa prova.
