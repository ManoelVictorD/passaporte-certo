import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ler = (p) => readFileSync(join(process.cwd(), p), 'utf8');

describe('trava estática do nascimento', () => {
  it('nenhum innerHTML/outerHTML/document.write no código do app', () => {
    const arquivos = ['src/main.js', 'src/ui.js', ...readdirSync('src/lib').map((f) => `src/lib/${f}`)];
    for (const arquivo of arquivos) {
      const codigo = ler(arquivo);
      expect(codigo, arquivo).not.toMatch(/\.innerHTML|\.outerHTML|document\.write|insertAdjacentHTML/);
    }
  });

  it('CSP sem frame-ancestors e sem unsafe-inline (A39)', () => {
    const html = ler('index.html');
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
    expect(csp).not.toContain('frame-ancestors');
    expect(csp).not.toContain('unsafe-inline');
    expect(csp).toContain("default-src 'self'");
  });

  it('identidade própria: tokens do documento/carimbo, paleta Armadaine ausente', () => {
    const css = ler('src/styles.css');
    expect(css).toContain('--papel: #f6f1e3');
    expect(css).toContain('--azul: #0b3d66');
    expect(css).toContain('--carimbo-vermelho: #b3231b');
    expect(css.toLowerCase()).not.toContain('#0a1628');
    expect(css.toLowerCase()).not.toContain('#00d4b8');
    expect(css.toLowerCase()).not.toContain('#ffb020');
  });

  it('arquivos de UI dentro do limite de linhas (A88: ≤800, ideal ≤500)', () => {
    for (const arquivo of ['src/main.js', 'src/ui.js', 'src/styles.css', 'index.html']) {
      expect(ler(arquivo).split('\n').length, arquivo).toBeLessThanOrEqual(800);
    }
  });

  it('sem resíduo do projeto-modelo', () => {
    const proibidos = ['cnh-no-prazo', 'CNH no Prazo', 'Contran', 'Detran', 'placa-veredito', 'processo-sem-pix'];
    for (const arquivo of ['index.html', 'README.md', 'src/main.js', 'src/ui.js', 'src/styles.css']) {
      const texto = ler(arquivo);
      for (const termo of proibidos) expect(texto, `${arquivo}: ${termo}`).not.toContain(termo);
    }
  });

  it('a página nunca pede senha e declara que não é site oficial', () => {
    const html = ler('index.html');
    expect(html).toContain('nunca pede senha');
    expect(html).toContain('sem vínculo com a Polícia Federal');
    expect(html).not.toMatch(/type="password"/);
  });
});

describe('regressão — nascimento 18/12/2026', () => {
  it('service worker: isShell exato (sem endsWith vazio), shell network-first, cache v1', () => {
    const sw = ler('public/sw.js');
    expect(sw).not.toContain("endsWith(p.replace('./', ''))");
    expect(sw).toContain("rel === p.replace('./', '')");
    expect(sw).toContain('passaporte-certo-v1');
    expect(sw).toContain('network-first');
  });

  it('frescor com workflow agendado real (não só no push)', () => {
    const wf = ler('.github/workflows/frescor-dados.yml');
    expect(wf).toContain('schedule:');
    expect(wf).toContain('cron:');
    expect(wf).toContain('npm run check:frescor');
    expect(ler('package.json')).toContain('"check:frescor"');
    expect(ler('.github/workflows/actions.lock')).toContain('frescor-dados.yml');
  });

  it('nenhum parâmetro de URL muda regra, valor ou veredito', () => {
    for (const arquivo of ['src/main.js', 'src/ui.js', ...readdirSync('src/lib').map((f) => `src/lib/${f}`)]) {
      expect(ler(arquivo), arquivo).not.toMatch(/get\('hoje'\)|get\('valor'\)|get\('veredito'\)/);
    }
  });

  it('o domínio conferido nunca é acessado (sem fetch/XHR no app)', () => {
    for (const arquivo of ['src/main.js', 'src/ui.js', ...readdirSync('src/lib').map((f) => `src/lib/${f}`)]) {
      expect(ler(arquivo), arquivo).not.toMatch(/\bfetch\(|XMLHttpRequest|sendBeacon/);
    }
  });
});
