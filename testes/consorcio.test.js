// node testes/consorcio.test.js : casos com resultado conhecido do simulador.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'simulador.html'), 'utf8');
const js = html.slice(html.indexOf('function calcConsorcio'), html.indexOf('function campoNum'));
const calc = new Function(js + '; return calcConsorcio;')();
const perto = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} x ${b}`);

// Linhas da planilha "Simulador de consórcio - set/2026" da casa (grupo, carta, prazo, taxas, parcela).
const grupos = [
  ['1677', 197392.98, 87, 26.9, 3, 2947.07],
  ['1623', 57512.50, 62, 23.9, 5, 1195.69],
];
for (const [g, credito, prazo, adm, fundo, parcela] of grupos)
  perto(calc({credito, prazo, adm, fundo}).parcela, parcela, 0.5, 'grupo ' + g);

// Com lance, o que foi pago no lance mais as parcelas restantes tem de fechar o total.
for (const lance of [0, 10, 38, 42]) {
  const r = calc({credito: 592178.94, prazo: 87, adm: 26.9, fundo: 3, lance});
  perto(r.valorLance + r.parcelaPosLance * r.prazo, r.total, 0.01, 'soma com lance ' + lance);
}
// Sem taxa ou prazo informados, não aparece número nenhum.
assert(calc({credito: 200000, prazo: NaN, adm: NaN, fundo: NaN}).erro);
assert(calc({credito: 200000, prazo: 80, adm: 20, fundo: 2, lance: 130}).erro);
console.log('ok');
