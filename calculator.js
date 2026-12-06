// Calculadora
(function (root) {
  const TOLERANCIA = 1e-12;
  const MAX_ITER = 1000;

  function sumar(a, b) { return a + b; }
  function restar(a, b) { return a - b; }
  function multiplicar(a, b) { return a * b; }
  function dividir(a, b) {
    if (b === 0) throw new Error("No se puede dividir entre cero");
    return a / b;
  }

  function absoluto(x) { return x < 0 ? restar(0, x) : x; }

  // Método de Newton 
  function raizCuadrada(x) {
    if (x < 0) throw new Error("No existe raíz cuadrada real de un número negativo");
    if (x === 0) return 0;
    let g = x > 1 ? dividir(x, 2) : 1;
    for (let i = 0; i < MAX_ITER; i++) {
      const siguiente = dividir(sumar(g, dividir(x, g)), 2);
      if (absoluto(restar(siguiente, g)) <= multiplicar(TOLERANCIA, siguiente)) return siguiente;
      g = siguiente;
    }
    return g;
  }

  // Serie de Taylor
  function exponencial(x) {
    if (x < 0) return dividir(1, exponencial(restar(0, x)));
    let termino = 1;
    let suma = 1;
    for (let n = 1; n < MAX_ITER; n++) {
      termino = dividir(multiplicar(termino, x), n);
      suma = sumar(suma, termino);
      if (absoluto(termino) < TOLERANCIA) break;
    }
    return suma;
  }

  const Calc = { sumar, restar, multiplicar, dividir, raizCuadrada, exponencial };
  if (typeof module !== "undefined" && module.exports) module.exports = Calc;
  else root.Calc = Calc;
})(typeof window !== "undefined" ? window : globalThis);
