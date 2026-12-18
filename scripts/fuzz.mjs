// fuzz.mjs — fuzzing das funções puras (baseline A46), seed fixo.
// Invariantes: entrada qualquer nunca lança exceção; veredito 'confere'
// nunca coexiste com sinal grave/atenção; Pix para pessoa física ou
// beneficiário outro sempre reprova ('pare'); domínio gov.br nunca é
// sinal grave de domínio; importação malformada nunca quebra.

import { avaliar, analisarDominio } from '../src/lib/regras.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { importarCasos as importar } from '../src/lib/store.js';

let seed = 20261218;
function aleatorio() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];

const dominios = ['servicos.pf.gov.br', 'gov.br', 'passaporte-gov.exemplo', 'site-qualquer.com', '', null, 42, 'https://x.gov.br/caminho?a=1', 'gov.br.evil.exemplo'];
const ITERACOES = 4000;

for (let i = 0; i < ITERACOES; i++) {
  const entrada = {
    dominio: escolher(dominios),
    loginGov: escolher(['antes', 'nao-pediu', 'nao-sei', '', null]),
    cobranca: escolher(['pagtesouro-boleto', 'pix-pessoa-fisica', 'pix-empresa', 'cartao-site', 'ainda-nao', 'x']),
    beneficiario: escolher(['oficial', 'outro', 'nao-conferi', '']),
    valor: escolher([257.25, 189.9, 300, 0, null, NaN, -5, 'lixo']),
    vendeVaga: aleatorio() > 0.7,
    pedeSenha: aleatorio() > 0.8,
    pressao: aleatorio() > 0.5,
    dadosWhatsapp: aleatorio() > 0.5,
    jaPagou: escolher(['nao', 'sim', '']),
  };
  const r = avaliar(entrada);
  if (r.ok) {
    if (r.veredito === 'confere' && (r.graves > 0 || r.atencoes > 0)) {
      throw new Error(`invariante: confere com sinal pendente (${JSON.stringify(entrada)})`);
    }
    if ((entrada.cobranca === 'pix-pessoa-fisica' || entrada.beneficiario === 'outro') && r.veredito !== 'pare') {
      throw new Error('invariante: cobrança/beneficiário de golpe sem veredito pare');
    }
    if (r.graves > 0 && r.veredito !== 'pare') throw new Error('invariante: grave sem pare');
    const sinalDominio = r.sinais.find((s) => s.id === 'dominio');
    if (analisarDominio(entrada.dominio).classe === 'oficial' && sinalDominio.nivel !== 'ok') {
      throw new Error('invariante: domínio gov.br não reconhecido como oficial');
    }
    if (entrada.jaPagou === 'sim' && !r.seJaPagou) throw new Error('invariante: já pagou sem passos');
  }
  normalizarEntrada(entrada);
  importar(JSON.stringify({ app: 'passaporte-certo', casos: [{ entrada }] }));
  importar(escolher(['', 'lixo', '{}', '[]', null]));
}

console.log(`Fuzz OK: ${ITERACOES} iterações, invariantes mantidas.`);
