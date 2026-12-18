// dados.js — sinais oficiais, fontes e valores do Passaporte Certo.
//
// Cada regra carrega fonte e data (conferidas na análise de mercado de
// 16/12/2026). O campo `validoAte` é a marca de frescor: o teste de
// frescor (tests/frescor) FALHA quando a data passa, obrigando
// reconferir as fontes antes de qualquer nova publicação — dado vencido
// nunca é exibido como atual.

export const FRESCOR = {
  atualizadoEm: '2026-12-18',
  // Janela curta de propósito: o formulário novo é recente (14/12/2026)
  // e taxa/fluxo podem mudar; em 90 dias as fontes são reconferidas.
  validoAte: '2027-03-18',
};

export const REGRAS = {
  formularioNovo: {
    fonte: 'Polícia Federal — novo formulário de pedido de passaporte integrado ao gov.br, com login antes do preenchimento (lançado em 14/12/2026)',
    dataFonte: '2026-12-14',
  },
  taxaComum: {
    valor: 257.25,
    fonte: 'Polícia Federal / PagTesouro — taxa comum do passaporte de R$ 257,25, paga via PagTesouro ou boleto gerado pelo próprio sistema',
    dataFonte: '2026-12-16',
  },
  beneficiario: {
    cnpjPrefixo: '00.394.494',
    fonte: 'Tesouro Nacional — beneficiário da taxa é o Ministério da Justiça / Tesouro Nacional (CNPJ iniciado em 00.394.494), nunca pessoa física ou empresa qualquer',
    dataFonte: '2026-12-16',
  },
  dominioOficial: {
    fonte: 'gov.br — o pedido oficial vive em domínio gov.br (Polícia Federal / gov.br); site fora de gov.br cobrando pelo pedido não é o canal oficial',
    dataFonte: '2026-12-16',
  },
  vagaInexistente: {
    fonte: 'Polícia Federal — o agendamento é feito no sistema oficial após o pagamento da taxa; ninguém vende "vaga" de atendimento por fora',
    dataFonte: '2026-12-16',
  },
  senhaGovBr: {
    fonte: 'gov.br — a senha da conta gov.br só é digitada no próprio gov.br; nenhum atendente, site ou aplicativo pede essa senha por fora',
    dataFonte: '2026-12-16',
  },
  med: {
    fonte: 'Banco Central — Mecanismo Especial de Devolução (MED): quem pagou Pix em golpe pode pedir a devolução pelo próprio banco, o quanto antes',
    dataFonte: '2026-12-16',
  },
  boletim: {
    fonte: 'Polícia Civil — boletim de ocorrência (inclusive na delegacia virtual da UF) registra o golpe e sustenta os pedidos ao banco e aos canais oficiais',
    dataFonte: '2026-12-16',
  },
};

// Opções fechadas do formulário de conferência (valores estáveis; o
// rótulo que a pessoa lê vive no index.html e no relatório).
export const OPCOES = {
  loginGov: ['antes', 'nao-pediu', 'nao-sei'],
  cobranca: ['pagtesouro-boleto', 'pix-pessoa-fisica', 'pix-empresa', 'cartao-site', 'ainda-nao'],
  beneficiario: ['oficial', 'outro', 'nao-conferi'],
  jaPagou: ['nao', 'sim'],
};

export const ROTULOS_OPCAO = {
  loginGov: {
    antes: 'Pediu login gov.br antes do formulário',
    'nao-pediu': 'Não pediu login gov.br',
    'nao-sei': 'Não sei / não reparei',
  },
  cobranca: {
    'pagtesouro-boleto': 'PagTesouro ou boleto gerado pelo sistema',
    'pix-pessoa-fisica': 'Pix para pessoa física',
    'pix-empresa': 'Pix para empresa qualquer',
    'cartao-site': 'Cartão em site qualquer',
    'ainda-nao': 'Ainda não cobrou nada',
  },
  beneficiario: {
    oficial: 'Ministério da Justiça / Tesouro Nacional (CNPJ 00.394.494…)',
    outro: 'Outro nome',
    'nao-conferi': 'Não conferi o beneficiário',
  },
  jaPagou: {
    nao: 'Ainda não paguei',
    sim: 'Já paguei',
  },
};
