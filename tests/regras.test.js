import { describe, it, expect } from 'vitest';
import { avaliar, analisarDominio, extrairHost, validarEntrada, roteiroOficial, passosSeJaPagou, ROTULOS_VEREDITO } from '../src/lib/regras.js';

const oficial = {
  dominio: 'servicos.pf.gov.br',
  loginGov: 'antes',
  cobranca: 'pagtesouro-boleto',
  beneficiario: 'oficial',
  valor: 257.25,
  vendeVaga: false,
  pedeSenha: false,
  pressao: false,
  dadosWhatsapp: false,
  jaPagou: 'nao',
};
const golpe = {
  ...oficial,
  dominio: 'passaporte-gov-agendamento.exemplo',
  loginGov: 'nao-pediu',
  cobranca: 'pix-pessoa-fisica',
  beneficiario: 'outro',
  valor: 189.9,
  vendeVaga: true,
  pressao: true,
  dadosWhatsapp: true,
};

describe('extrairHost / analisarDominio', () => {
  it('extrai host de URL, domínio solto e texto com caminho', () => {
    expect(extrairHost('https://servicos.pf.gov.br/pedido?x=1')).toBe('servicos.pf.gov.br');
    expect(extrairHost('  PF.GOV.BR ')).toBe('pf.gov.br');
    expect(extrairHost('site.exemplo:8080/caminho')).toBe('site.exemplo');
    expect(extrairHost('usuario@site.exemplo')).toBe('site.exemplo');
  });
  it('retorna vazio para lixo, não-string e host sem ponto', () => {
    expect(extrairHost('')).toBe('');
    expect(extrairHost(null)).toBe('');
    expect(extrairHost(42)).toBe('');
    expect(extrairHost('localhost')).toBe('');
    expect(extrairHost('sem espaços aqui')).toBe('');
  });
  it('classifica oficial, imitação, outro e vazio', () => {
    expect(analisarDominio('gov.br').classe).toBe('oficial');
    expect(analisarDominio('www.gov.br').classe).toBe('oficial');
    expect(analisarDominio('passaporte-gov.exemplo').classe).toBe('imitacao');
    expect(analisarDominio('policia-federal-passaporte.exemplo').classe).toBe('imitacao');
    expect(analisarDominio('gov.br.evil.exemplo').classe).toBe('imitacao');
    expect(analisarDominio('loja-qualquer.exemplo').classe).toBe('outro');
    expect(analisarDominio('').classe).toBe('vazio');
  });
});

describe('validarEntrada', () => {
  it('aceita a entrada oficial completa', () => {
    expect(validarEntrada(oficial)).toEqual([]);
  });
  it('reprova objeto ausente e opções fora da lista', () => {
    expect(validarEntrada(null).length).toBeGreaterThan(0);
    expect(validarEntrada({}).length).toBe(4);
    expect(validarEntrada({ ...oficial, loginGov: 'x' })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, cobranca: '' })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, beneficiario: 'z' })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, jaPagou: 'talvez' })).toHaveLength(1);
  });
  it('valor: nulo/vazio ok, negativo/NaN/texto/enorme reprova', () => {
    expect(validarEntrada({ ...oficial, valor: null })).toEqual([]);
    expect(validarEntrada({ ...oficial, valor: '' })).toEqual([]);
    expect(validarEntrada({ ...oficial, valor: 0 })).toEqual([]);
    expect(validarEntrada({ ...oficial, valor: -1 })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, valor: NaN })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, valor: '257' })).toHaveLength(1);
    expect(validarEntrada({ ...oficial, valor: 100001 })).toHaveLength(1);
  });
});

describe('avaliar — vereditos', () => {
  it('jornada oficial completa carimba SINAIS OFICIAIS CONFEREM', () => {
    const r = avaliar(oficial);
    expect(r.ok).toBe(true);
    expect(r.veredito).toBe('confere');
    expect(r.rotulo).toBe('SINAIS OFICIAIS CONFEREM');
    expect(r.graves).toBe(0);
    expect(r.atencoes).toBe(0);
    expect(r.sinais.every((s) => s.nivel === 'ok')).toBe(true);
    expect(r.seJaPagou).toBeNull();
  });

  it('golpe típico carimba PARE com os sinais graves nomeados', () => {
    const r = avaliar(golpe);
    expect(r.veredito).toBe('pare');
    expect(r.rotulo).toBe(ROTULOS_VEREDITO.pare);
    const graves = r.sinais.filter((s) => s.nivel === 'grave').map((s) => s.id);
    expect(graves).toEqual(expect.arrayContaining(['dominio', 'login', 'cobranca', 'beneficiario', 'valor', 'vaga']));
    expect(r.graves).toBe(graves.length);
  });

  it('só pontos a conferir carimba CONFIRA ANTES DE PAGAR', () => {
    const r = avaliar({ ...oficial, dominio: '', loginGov: 'nao-sei', beneficiario: 'nao-conferi', valor: null });
    expect(r.veredito).toBe('confira');
    expect(r.graves).toBe(0);
    expect(r.atencoes).toBe(3);
  });

  it('entrada inválida retorna erros sem veredito', () => {
    const r = avaliar({ loginGov: 'x' });
    expect(r.ok).toBe(false);
    expect(r.erros.length).toBeGreaterThan(0);
  });

  it('cada forma de cobrança de golpe reprova sozinha', () => {
    for (const cobranca of ['pix-pessoa-fisica', 'pix-empresa', 'cartao-site']) {
      expect(avaliar({ ...oficial, cobranca }).veredito, cobranca).toBe('pare');
    }
    expect(avaliar({ ...oficial, cobranca: 'ainda-nao' }).veredito).toBe('confira');
  });

  it('beneficiário outro reprova; não conferido pede conferência', () => {
    expect(avaliar({ ...oficial, beneficiario: 'outro' }).veredito).toBe('pare');
    expect(avaliar({ ...oficial, beneficiario: 'nao-conferi' }).veredito).toBe('confira');
  });

  it('valor: igual ok, abaixo grave, acima atenção, ausente sem sinal', () => {
    const sinalValor = (v) => avaliar({ ...oficial, valor: v }).sinais.find((s) => s.id === 'valor');
    expect(sinalValor(257.25).nivel).toBe('ok');
    expect(sinalValor(257.251).nivel).toBe('ok');
    expect(sinalValor(100).nivel).toBe('grave');
    expect(sinalValor(257.24).nivel).toBe('grave');
    expect(sinalValor(300).nivel).toBe('atencao');
    expect(sinalValor(null)).toBeUndefined();
    expect(sinalValor('')).toBeUndefined();
  });

  it('promessas: vaga e senha são graves; pressão e conversa são atenção', () => {
    expect(avaliar({ ...oficial, vendeVaga: true }).veredito).toBe('pare');
    expect(avaliar({ ...oficial, pedeSenha: true }).veredito).toBe('pare');
    expect(avaliar({ ...oficial, pressao: true }).veredito).toBe('confira');
    expect(avaliar({ ...oficial, dadosWhatsapp: true }).veredito).toBe('confira');
  });

  it('domínio fora de gov.br sem imitar também é grave', () => {
    const r = avaliar({ ...oficial, dominio: 'loja-qualquer.exemplo' });
    expect(r.veredito).toBe('pare');
    expect(r.sinais.find((s) => s.id === 'dominio').titulo).toContain('Fora do gov.br');
  });

  it('todo sinal carrega fonte e data', () => {
    for (const s of avaliar(golpe).sinais) {
      expect(s.fonte.length).toBeGreaterThan(10);
      expect(s.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('já pagou traz MED, boletim e troca de senha; não pagou não traz', () => {
    const r = avaliar({ ...golpe, jaPagou: 'sim' });
    const titulos = r.seJaPagou.map((p) => p.titulo).join(' ');
    expect(titulos).toContain('MED');
    expect(titulos).toContain('boletim de ocorrência');
    expect(titulos).toContain('senha do gov.br');
    expect(avaliar(oficial).seJaPagou).toBeNull();
  });
});

describe('roteiro e passos', () => {
  it('roteiro oficial tem 7 passos na ordem da jornada', () => {
    const roteiro = roteiroOficial();
    expect(roteiro).toHaveLength(7);
    expect(roteiro[0]).toContain('gov.br');
    expect(roteiro[1]).toContain('login');
    expect(roteiro[3]).toContain('R$ 257,25');
    expect(roteiro[4]).toContain('00.394.494');
    expect(roteiro[5]).toContain('agendamento');
  });
  it('passos de quem já pagou têm fonte e data', () => {
    for (const p of passosSeJaPagou()) {
      expect(p.titulo.length).toBeGreaterThan(5);
      expect(p.fonte.length).toBeGreaterThan(10);
      expect(p.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
