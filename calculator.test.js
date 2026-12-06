// Ejecutar con: node --test
const test = require("node:test");
const assert = require("node:assert");
const Calc = require("./calculator.js");

const cerca = (real, esperado, tol = 1e-3) =>
  assert.ok(Math.abs(real - esperado) < tol, `obtenido ${real}, esperado ${esperado}`);

test("suma", () => {
  assert.strictEqual(Calc.sumar(2, 3), 5);
  cerca(Calc.sumar(0.1, 0.2), 0.3, 1e-9);
  assert.strictEqual(Calc.sumar(-4, 1), -3);
});

test("resta", () => {
  assert.strictEqual(Calc.restar(5, 3), 2);
  assert.strictEqual(Calc.restar(3, 5), -2);
});

test("multiplicación", () => {
  assert.strictEqual(Calc.multiplicar(4, 5), 20);
  assert.strictEqual(Calc.multiplicar(-2, 3), -6);
  assert.strictEqual(Calc.multiplicar(7, 0), 0);
});

test("división", () => {
  assert.strictEqual(Calc.dividir(10, 4), 2.5);
  assert.throws(() => Calc.dividir(1, 0), /cero/);
});

test("raíz cuadrada", () => {
  cerca(Calc.raizCuadrada(4), 2);
  cerca(Calc.raizCuadrada(2), 1.41421356);
  cerca(Calc.raizCuadrada(0.25), 0.5);
  cerca(Calc.raizCuadrada(1e6), 1000);
  assert.strictEqual(Calc.raizCuadrada(0), 0);
  assert.throws(() => Calc.raizCuadrada(-1), /negativo/);
});

test("exponencial base e", () => {
  cerca(Calc.exponencial(0), 1);
  cerca(Calc.exponencial(1), Math.E);
  cerca(Calc.exponencial(2.5), Math.exp(2.5));
  cerca(Calc.exponencial(-1), Math.exp(-1));
  cerca(Calc.exponencial(10), Math.exp(10), 1e-3);
});
