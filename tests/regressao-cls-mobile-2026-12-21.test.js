import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Regressão CLS da varredura semanal de 21/12/2026 (ESP-04/ESP-15):
// CLS celular 390px de 0,112 no Pages (teto 0,1). Causas: (1) a fonte
// embutida chegava depois da primeira pintura e o fallback system-ui,
// ~4% mais largo que a Liberation Sans, fazia o cabeçalho encolher
// uma linha; (2) o skeleton do resultado era mais alto que o estado
// vazio final e a lista de salvos nascia vazia. Correção: preload das
// fontes, Arial (metricamente compatível) antes de system-ui e
// estados vazios estáticos idênticos aos que o JS monta. Medição
// local com atraso de JS/fonte reproduzindo o Pages: 0,0456 -> 0,0000
// em 390px (1440/768 também 0).
const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('regressão CLS mobile 2026-12-21', () => {
  it('fontes embutidas com preload no HTML', () => {
    const html = ler('index.html');
    expect(html).toContain('rel="preload" href="./src/fonts/liberation-sans-regular.woff2" as="font"');
    expect(html).toContain('rel="preload" href="./src/fonts/liberation-sans-bold.woff2" as="font"');
  });
  it('fallback metricamente compatível antes de system-ui', () => {
    const css = ler('src/styles.css');
    expect(css).toContain('--fonte-corpo: "Liberation Sans", Arial, "Helvetica Neue", system-ui, sans-serif;');
    expect(css).toContain('--fonte-titulo: "Liberation Sans", "Liberation Sans Fallback", Arial, sans-serif;');
    expect(css).toMatch(/font-family: "Liberation Sans Fallback";[^}]*size-adjust: 94%;/);
  });
  it('resultado e salvos nascem no estado vazio final, sem skeleton maior', () => {
    const html = ler('index.html');
    expect(html).toContain('<div id="resultado" aria-live="polite" aria-busy="false"><div class="estado-vazio" data-estado="vazio">');
    expect(html).toContain('Nenhuma conferência ainda.');
    expect(html).toContain('<div id="lista-salvos"><p class="estado-vazio" data-estado="vazio">Nada salvo ainda.');
    expect(html).not.toContain('skeleton-carimbo');
  });
});
