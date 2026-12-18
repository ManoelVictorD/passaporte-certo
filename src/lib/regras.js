// regras.js — o motor de conferência do Passaporte Certo.
//
// Funções puras, sem DOM e sem rede: a entrada é o que a pessoa viu no
// site/anúncio (domínio digitado, login, cobrança, beneficiário, valor,
// promessas) e a saída é o veredito carimbado com cada sinal explicado
// e a fonte de cada regra. O endereço digitado NUNCA é acessado — ele é
// só texto analisado localmente.

import { REGRAS, OPCOES } from './dados.js';

export const ROTULOS_VEREDITO = {
  pare: 'PARE — sinais de golpe',
  confira: 'CONFIRA ANTES DE PAGAR',
  confere: 'SINAIS OFICIAIS CONFEREM',
};

// Extrai o host de um texto qualquer (URL colada, domínio solto, texto
// com caminho). Retorna '' quando não há host reconhecível. Nunca lança.
export function extrairHost(texto) {
  if (typeof texto !== 'string') return '';
  const limpo = texto.trim().toLowerCase().slice(0, 300);
  if (!limpo) return '';
  const semEsquema = limpo.replace(/^[a-z][a-z0-9+.-]*:\/\//, '');
  const host = semEsquema.split(/[/?#\s]/)[0].split('@').pop().split(':')[0];
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host : '';
}

// Classifica o domínio: 'oficial' (gov.br), 'imitacao' (parece oficial
// mas não é), 'outro' (fora de gov.br sem imitar) ou 'vazio'.
export function analisarDominio(texto) {
  const host = extrairHost(texto);
  if (!host) return { host: '', classe: 'vazio' };
  if (host === 'gov.br' || host.endsWith('.gov.br')) return { host, classe: 'oficial' };
  const imita = /(gov|passaporte|policia|federal|pf-|-pf)/.test(host);
  return { host, classe: imita ? 'imitacao' : 'outro' };
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object') return ['Preencha a conferência para ver o veredito.'];
  if (!OPCOES.loginGov.includes(entrada.loginGov)) erros.push('Conte se o site pediu login gov.br antes do formulário.');
  if (!OPCOES.cobranca.includes(entrada.cobranca)) erros.push('Conte como a cobrança foi (ou seria) feita.');
  if (!OPCOES.beneficiario.includes(entrada.beneficiario)) erros.push('Conte quem aparece como beneficiário do pagamento.');
  if (!OPCOES.jaPagou.includes(entrada.jaPagou)) erros.push('Conte se você já pagou alguma coisa.');
  const valor = entrada.valor;
  if (valor !== null && valor !== undefined && valor !== '') {
    if (typeof valor !== 'number' || !Number.isFinite(valor) || valor < 0 || valor > 100000) {
      erros.push('O valor cobrado precisa ser um número válido (ou deixe em branco).');
    }
  }
  return erros;
}

function sinal(id, nivel, titulo, detalhe, regra) {
  return { id, nivel, titulo, detalhe, fonte: regra.fonte, dataFonte: regra.dataFonte };
}

// Avalia a jornada conferida. Níveis: 'grave' (golpe), 'atencao'
// (conferir), 'ok' (sinal oficial). Veredito: qualquer grave → 'pare';
// senão qualquer atenção → 'confira'; senão 'confere'.
export function avaliar(entrada) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };

  const sinais = [];
  const dominio = analisarDominio(entrada.dominio);

  if (dominio.classe === 'oficial') {
    sinais.push(sinal('dominio', 'ok', `Domínio oficial: ${dominio.host}`,
      'O endereço termina em gov.br, como o canal oficial do pedido.', REGRAS.dominioOficial));
  } else if (dominio.classe === 'imitacao') {
    sinais.push(sinal('dominio', 'grave', `Domínio que imita o oficial: ${dominio.host}`,
      'O endereço parece oficial, mas NÃO termina em gov.br. Site falso de passaporte vive exatamente dessa imitação — não pague nada nele.', REGRAS.dominioOficial));
  } else if (dominio.classe === 'outro') {
    sinais.push(sinal('dominio', 'grave', `Fora do gov.br: ${dominio.host}`,
      'O pedido oficial de passaporte vive em domínio gov.br. Cobrança fora dele não é a taxa oficial.', REGRAS.dominioOficial));
  } else {
    sinais.push(sinal('dominio', 'atencao', 'Domínio não conferido',
      'Você não informou o endereço do site. Antes de pagar, confira se ele termina em gov.br.', REGRAS.dominioOficial));
  }

  if (entrada.loginGov === 'antes') {
    sinais.push(sinal('login', 'ok', 'Login gov.br antes do formulário',
      'É o fluxo novo oficial: desde 14/12/2026 o formulário pede login gov.br antes do preenchimento.', REGRAS.formularioNovo));
  } else if (entrada.loginGov === 'nao-pediu') {
    sinais.push(sinal('login', 'grave', 'Sem login gov.br antes do formulário',
      'O formulário oficial novo exige login gov.br antes de preencher. Formulário que já abre pedindo dados e pagamento, sem login, não é o oficial.', REGRAS.formularioNovo));
  } else {
    sinais.push(sinal('login', 'atencao', 'Login gov.br não reparado',
      'Volte ao site e repare: o oficial pede login gov.br antes do formulário. Se não pedir, pare.', REGRAS.formularioNovo));
  }

  if (entrada.cobranca === 'pagtesouro-boleto') {
    sinais.push(sinal('cobranca', 'ok', 'Cobrança pelo PagTesouro / boleto do sistema',
      'É a forma oficial de pagar a taxa: PagTesouro ou boleto gerado pelo próprio sistema do pedido.', REGRAS.taxaComum));
  } else if (entrada.cobranca === 'pix-pessoa-fisica') {
    sinais.push(sinal('cobranca', 'grave', 'Pix para pessoa física',
      'A taxa do passaporte nunca é Pix para uma pessoa. Isso é o golpe clássico do anúncio falso.', REGRAS.beneficiario));
  } else if (entrada.cobranca === 'pix-empresa') {
    sinais.push(sinal('cobranca', 'grave', 'Pix para empresa qualquer',
      'A taxa oficial vai para o Ministério da Justiça / Tesouro Nacional, nunca para empresa qualquer via Pix.', REGRAS.beneficiario));
  } else if (entrada.cobranca === 'cartao-site') {
    sinais.push(sinal('cobranca', 'grave', 'Cartão em site qualquer',
      'Fora do PagTesouro/boleto do sistema oficial, cobrança de "taxa de passaporte" em site qualquer não é a taxa oficial.', REGRAS.taxaComum));
  } else {
    sinais.push(sinal('cobranca', 'atencao', 'Cobrança ainda não apareceu',
      'Quando aparecer, ela tem que ser PagTesouro ou boleto do sistema, para o beneficiário oficial. Qualquer outra forma: pare.', REGRAS.taxaComum));
  }

  if (entrada.beneficiario === 'oficial') {
    sinais.push(sinal('beneficiario', 'ok', 'Beneficiário oficial',
      'Ministério da Justiça / Tesouro Nacional, CNPJ iniciado em 00.394.494 — é quem recebe a taxa de verdade.', REGRAS.beneficiario));
  } else if (entrada.beneficiario === 'outro') {
    sinais.push(sinal('beneficiario', 'grave', 'Beneficiário diferente do oficial',
      'Se o beneficiário não é o Ministério da Justiça / Tesouro Nacional (CNPJ 00.394.494…), o dinheiro não está indo para a taxa oficial.', REGRAS.beneficiario));
  } else {
    sinais.push(sinal('beneficiario', 'atencao', 'Beneficiário não conferido',
      'Antes de confirmar o pagamento, leia o beneficiário na tela do banco: tem que ser Ministério da Justiça / Tesouro Nacional (CNPJ 00.394.494…).', REGRAS.beneficiario));
  }

  const valor = entrada.valor === '' || entrada.valor === undefined ? null : entrada.valor;
  if (valor !== null) {
    if (Math.abs(valor - REGRAS.taxaComum.valor) < 0.005) {
      sinais.push(sinal('valor', 'ok', 'Valor igual ao da taxa comum: R$ 257,25',
        'O valor cobrado bate com a taxa comum oficial do passaporte.', REGRAS.taxaComum));
    } else if (valor < REGRAS.taxaComum.valor) {
      sinais.push(sinal('valor', 'grave', 'Valor abaixo da taxa oficial',
        'Cobrança menor que R$ 257,25 com promessa de "desconto" ou "promoção" é isca de golpe: a taxa comum não tem desconto por anúncio.', REGRAS.taxaComum));
    } else {
      sinais.push(sinal('valor', 'atencao', 'Valor diferente da taxa comum (R$ 257,25)',
        'Pode ser outro tipo de pedido ou cobrança indevida somada. Confira o valor no canal oficial antes de pagar — nunca pague a diferença para "liberar" nada.', REGRAS.taxaComum));
    }
  }

  if (entrada.vendeVaga) {
    sinais.push(sinal('vaga', 'grave', 'Vende "vaga" ou agendamento garantido',
      'Não existe vaga vendida por fora: o agendamento é feito no sistema oficial depois do pagamento da taxa.', REGRAS.vagaInexistente));
  }
  if (entrada.pedeSenha) {
    sinais.push(sinal('senha', 'grave', 'Pede a senha do gov.br fora do gov.br',
      'A senha da conta gov.br só é digitada no próprio gov.br. Quem pede essa senha por site, aplicativo ou conversa quer a sua conta.', REGRAS.senhaGovBr));
  }
  if (entrada.pressao) {
    sinais.push(sinal('pressao', 'atencao', 'Pressão de urgência ou desconto relâmpago',
      'Urgência fabricada ("só hoje", "últimas vagas") é técnica de golpe para você pagar sem conferir os sinais acima.', REGRAS.vagaInexistente));
  }
  if (entrada.dadosWhatsapp) {
    sinais.push(sinal('whatsapp', 'atencao', 'Pede dados/documentos por conversa',
      'O pedido oficial é preenchido no formulário com login gov.br, não por conversa em aplicativo de mensagem.', REGRAS.formularioNovo));
  }

  const graves = sinais.filter((s) => s.nivel === 'grave').length;
  const atencoes = sinais.filter((s) => s.nivel === 'atencao').length;
  const veredito = graves > 0 ? 'pare' : atencoes > 0 ? 'confira' : 'confere';

  return {
    ok: true,
    veredito,
    rotulo: ROTULOS_VEREDITO[veredito],
    graves,
    atencoes,
    sinais,
    roteiro: roteiroOficial(),
    seJaPagou: entrada.jaPagou === 'sim' ? passosSeJaPagou() : null,
    alertas: [
      'Nunca pague taxa de passaporte por Pix para pessoa física ou empresa qualquer.',
      'Confira o beneficiário na tela do banco antes de confirmar: Ministério da Justiça / Tesouro Nacional (CNPJ 00.394.494…).',
      'A senha do gov.br só é digitada no próprio gov.br — esta página nunca pede senha nenhuma.',
    ],
  };
}

export function roteiroOficial() {
  return [
    'Entre pelo canal oficial em domínio gov.br (Polícia Federal / gov.br) — digite o endereço você mesmo, sem clicar em anúncio.',
    'Faça login com a sua conta gov.br: no formulário novo (desde 14/12/2026), o login vem antes do preenchimento.',
    'Preencha o formulário do pedido dentro do sistema oficial e confira os dados antes de enviar.',
    'Gere a cobrança no próprio sistema: PagTesouro ou boleto, taxa comum de R$ 257,25.',
    'Antes de confirmar no banco, confira o beneficiário: Ministério da Justiça / Tesouro Nacional (CNPJ iniciado em 00.394.494).',
    'Com a taxa paga, faça o agendamento do atendimento no sistema oficial — vaga não se compra por fora.',
    'Compareça ao posto da Polícia Federal no dia agendado com os documentos originais pedidos no sistema.',
  ];
}

export function passosSeJaPagou() {
  return [
    { titulo: 'Peça o MED no seu banco agora', detalhe: 'Se pagou por Pix, abra o aplicativo do seu banco e peça a devolução pelo Mecanismo Especial de Devolução (MED), contando que foi golpe. Quanto antes, maior a chance de o valor ainda estar na conta de destino.', fonte: REGRAS.med.fonte, dataFonte: REGRAS.med.dataFonte },
    { titulo: 'Registre o boletim de ocorrência', detalhe: 'Faça o boletim de ocorrência na delegacia virtual da sua UF (ou presencialmente), guardando comprovantes, prints do anúncio/site e a chave Pix ou dados do beneficiário.', fonte: REGRAS.boletim.fonte, dataFonte: REGRAS.boletim.dataFonte },
    { titulo: 'Avise o banco do destino e guarde tudo', detalhe: 'Guarde comprovante, horário, valor e beneficiário. Se o banco pedir, apresente o boletim de ocorrência — ele sustenta o pedido de devolução.', fonte: REGRAS.med.fonte, dataFonte: REGRAS.med.dataFonte },
    { titulo: 'Troque a senha do gov.br se você a digitou fora do gov.br', detalhe: 'Se informou a senha em site ou conversa, troque a senha da conta gov.br pelo canal oficial e ative a verificação em duas etapas.', fonte: REGRAS.senhaGovBr.fonte, dataFonte: REGRAS.senhaGovBr.dataFonte },
    { titulo: 'Refaça o pedido só pelo canal oficial', detalhe: 'O pagamento ao golpista não gera pedido nenhum. Recomece pelo domínio gov.br, com login antes do formulário e taxa para o beneficiário oficial.', fonte: REGRAS.formularioNovo.fonte, dataFonte: REGRAS.formularioNovo.dataFonte },
  ];
}
