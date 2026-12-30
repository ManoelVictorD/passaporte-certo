import { describe, expect, it } from "vitest";
import { avaliar } from "../src/lib/regras.js";

// A196 ESP-14: pares entre domínio, login, cobrança, beneficiário e
// pagamento já feito, os sinais que juntos formam o veredito.
describe("pares de parâmetros da jornada (A196)", () => {
  it("cobre os pares e nunca dá confere com sinal grave presente", () => {
    const dominios = ["servicos.pf.gov.br", "passaporte-rapido.exemplo.invalid", ""];
    const logins = ["antes", "nao-pediu", "nao-sei"];
    const cobrancas = ["pagtesouro-boleto", "pix-pessoa-fisica", "ainda-nao"];
    const beneficiarios = ["oficial", "outro", "nao-conferi"];
    const pares = new Set();
    for (const dominio of dominios)
      for (const loginGov of logins)
        for (const cobranca of cobrancas)
          for (const beneficiario of beneficiarios) {
            const valores = [dominio, loginGov, cobranca, beneficiario];
            for (let i = 0; i < 4; i++)
              for (let j = i + 1; j < 4; j++)
                pares.add(`${i}:${valores[i]}|${j}:${valores[j]}`);
            const r = avaliar({
              dominio, loginGov, cobranca, beneficiario,
              valor: 257.25, vendeVaga: false, pedeSenha: false,
              pressao: false, dadosWhatsapp: false, jaPagou: "nao",
            });
            expect(r.ok).toBe(true);
            const temGrave = r.sinais.some((s) => s.nivel === "grave");
            if (temGrave) expect(r.veredito).toBe("pare");
            if (dominio.endsWith(".gov.br") && loginGov === "antes" &&
                cobranca === "pagtesouro-boleto" && beneficiario === "oficial")
              expect(r.veredito).toBe("confere");
          }
    expect(pares.size).toBe(6 * 9);
  });
});
