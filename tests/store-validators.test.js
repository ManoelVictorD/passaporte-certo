import { describe, it, expect } from 'vitest';
import { textoSeguro, normalizarEntrada, lerParametros } from '../src/lib/validators.js';
import { CHAVE, lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos } from '../src/lib/store.js';
import { montarRelatorio, moeda } from '../src/lib/relatorio.js';
import { avaliar } from '../src/lib/regras.js';

const entrada = {
  dominio: 'servicos.pf.gov.br', loginGov: 'antes', cobranca: 'pagtesouro-boleto',
  beneficiario: 'oficial', valor: 257.25, vendeVaga: false, pedeSenha: false,
  pressao: false, dadosWhatsapp: false, jaPagou: 'nao',
};

function storageFalso(inicial = {}) {
  const mapa = new Map(Object.entries(inicial));
  return {
    getItem: (k) => (mapa.has(k) ? mapa.get(k) : null),
    setItem: (k, v) => mapa.set(k, String(v)),
    _mapa: mapa,
  };
}

describe('textoSeguro', () => {
  it('remove controles, apara e limita', () => {
    expect(textoSeguro('  abc  ')).toBe('abc');
    expect(textoSeguro('x'.repeat(200))).toHaveLength(120);
    expect(textoSeguro('x'.repeat(200), 10)).toHaveLength(10);
  });
  it('não-string vira vazio', () => {
    expect(textoSeguro(null)).toBe('');
    expect(textoSeguro(42)).toBe('');
    expect(textoSeguro(undefined)).toBe('');
  });
});

describe('normalizarEntrada', () => {
  it('normaliza entrada válida e descarta chaves extras', () => {
    const n = normalizarEntrada({ ...entrada, extra: 'x', dominio: '  servicos.pf.gov.br ' });
    expect(n.dominio).toBe('servicos.pf.gov.br');
    expect(n.extra).toBeUndefined();
    expect(n.valor).toBe(257.25);
  });
  it('força booleanos estritos e valor numérico', () => {
    const n = normalizarEntrada({ ...entrada, vendeVaga: 'sim', valor: '257.25' });
    expect(n.vendeVaga).toBe(false);
    expect(n.valor).toBe(257.25);
    expect(normalizarEntrada({ ...entrada, valor: '' }).valor).toBeNull();
    expect(normalizarEntrada({ ...entrada, valor: undefined }).valor).toBeNull();
  });
  it('retorna null para forma irrecuperável', () => {
    expect(normalizarEntrada(null)).toBeNull();
    expect(normalizarEntrada([])).toBeNull();
    expect(normalizarEntrada('texto')).toBeNull();
    expect(normalizarEntrada({ ...entrada, loginGov: 'x' })).toBeNull();
    expect(normalizarEntrada({ ...entrada, valor: 'lixo' })).toBeNull();
  });
});

describe('lerParametros', () => {
  it('só exemplo=1 é aceito; nada muda regra ou veredito', () => {
    expect(lerParametros('?exemplo=1')).toEqual({ exemplo: true });
    expect(lerParametros('?exemplo=0')).toEqual({ exemplo: false });
    expect(lerParametros('?hoje=2020-01-01&valor=1')).toEqual({ exemplo: false });
    expect(lerParametros('')).toEqual({ exemplo: false });
    expect(lerParametros(null)).toEqual({ exemplo: false });
  });
});

describe('store local', () => {
  it('salva, lê, apaga — só no aparelho', () => {
    const st = storageFalso();
    expect(lerCasos(st)).toEqual([]);
    const r = salvarCaso(st, { id: 'c1', rotulo: 'Oficial', salvoEm: '2026-12-18T00:00:00Z', entrada });
    expect(r.ok).toBe(true);
    expect(lerCasos(st)).toHaveLength(1);
    expect(lerCasos(st)[0].rotulo).toBe('Oficial');
    const r2 = apagarCaso(st, 'c1');
    expect(r2.ok).toBe(true);
    expect(lerCasos(st)).toEqual([]);
  });
  it('salvar com mesmo id substitui; teto de 20 casos', () => {
    const st = storageFalso();
    for (let i = 0; i < 25; i++) salvarCaso(st, { id: `c${i}`, rotulo: `Caso ${i}`, entrada });
    expect(lerCasos(st)).toHaveLength(20);
    salvarCaso(st, { id: 'c24', rotulo: 'Atualizado', entrada });
    expect(lerCasos(st).filter((c) => c.id === 'c24')).toHaveLength(1);
    expect(lerCasos(st)[0].rotulo).toBe('Atualizado');
  });
  it('entrada inválida não salva; storage quebrado vira erro legível', () => {
    const st = storageFalso();
    expect(salvarCaso(st, { entrada: { loginGov: 'x' } }).ok).toBe(false);
    const quebrado = { getItem: () => null, setItem: () => { throw new Error('cheio'); } };
    expect(salvarCaso(quebrado, { entrada }).ok).toBe(false);
    expect(apagarCaso(quebrado, 'x').ok).toBe(false);
  });
  it('dado corrompido no storage vira lista vazia, nunca exceção', () => {
    expect(lerCasos(storageFalso({ [CHAVE]: 'lixo{' }))).toEqual([]);
    expect(lerCasos(storageFalso({ [CHAVE]: '{"a":1}' }))).toEqual([]);
    expect(lerCasos(storageFalso({ [CHAVE]: '[null, 42, {"entrada":null}]' }))).toEqual([]);
    const parcial = lerCasos(storageFalso({ [CHAVE]: JSON.stringify([{ id: 'x', entrada }]) }));
    expect(parcial).toHaveLength(1);
    expect(parcial[0].rotulo).toBe('Conferência salva');
  });
  it('export/import faz a volta completa e rejeita arquivo alheio', () => {
    const st = storageFalso();
    salvarCaso(st, { id: 'c1', rotulo: 'Oficial', entrada });
    const texto = exportarCasos(lerCasos(st));
    const r = importarCasos(texto);
    expect(r.ok).toBe(true);
    expect(r.casos).toHaveLength(1);
    expect(r.casos[0].entrada.dominio).toBe('servicos.pf.gov.br');
    expect(importarCasos('{"app":"outro","casos":[]}').ok).toBe(false);
    expect(importarCasos('não é json').ok).toBe(false);
    expect(importarCasos('x'.repeat(200001)).ok).toBe(false);
    expect(importarCasos(null).ok).toBe(false);
    expect(importarCasos(JSON.stringify({ app: 'passaporte-certo', casos: [{ entrada: null }, { id: 'y', entrada }] })).casos).toHaveLength(1);
  });
});

describe('relatório copiável', () => {
  it('moeda formata em pt-BR', () => {
    expect(moeda(257.25)).toContain('257,25');
  });
  it('resumo do golpe traz veredito, sinais, roteiro e aviso educativo', () => {
    const golpe = { ...entrada, dominio: 'passaporte-gov.exemplo', cobranca: 'pix-pessoa-fisica', beneficiario: 'outro', valor: 189.9, jaPagou: 'sim' };
    const texto = montarRelatorio(golpe, avaliar(golpe));
    expect(texto).toContain('PARE — sinais de golpe');
    expect(texto).toContain('[SINAL DE GOLPE]');
    expect(texto).toContain('Roteiro oficial:');
    expect(texto).toContain('Se já pagou:');
    expect(texto).toContain('MED');
    expect(texto).toContain('Ferramenta educativa');
  });
  it('resultado inválido gera texto vazio; sem valor não inventa valor', () => {
    expect(montarRelatorio(entrada, { ok: false })).toBe('');
    expect(montarRelatorio(entrada, null)).toBe('');
    const semValor = { ...entrada, valor: null, dominio: '' };
    const texto = montarRelatorio(semValor, avaliar(semValor));
    expect(texto).not.toContain('Valor cobrado');
    expect(texto).toContain('(domínio não informado)');
  });
});
