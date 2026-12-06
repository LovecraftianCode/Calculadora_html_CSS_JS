const pantalla = document.getElementById("pantalla");
let actual = "0";       
let guardado = null;    
let operacion = null;   
let reiniciar = false;  

function formatear(n) {
  if (!isFinite(n)) return "Error";
  return String(parseFloat(n.toPrecision(12)));
}
function mostrar() { pantalla.textContent = actual; }

function calcular() {
  if (operacion === null) return;
  try {
    actual = formatear(Calc[operacion](guardado, parseFloat(actual)));
  } catch (e) {
    actual = e.message;
  }
  operacion = null; guardado = null; reiniciar = true;
}

function unaria(fn) {
  try { actual = formatear(Calc[fn](parseFloat(actual))); }
  catch (e) { actual = e.message; }
  reiniciar = true;
}

document.querySelector(".teclas").addEventListener("click", (ev) => {
  const b = ev.target.closest("button");
  if (!b) return;
  if (b.dataset.num !== undefined) {
    const d = b.dataset.num;
    if (reiniciar || actual === "0" || isNaN(parseFloat(actual))) { actual = d === "." ? "0." : d; reiniciar = false; }
    else if (d !== "." || !actual.includes(".")) actual += d;
  } else if (b.dataset.op) {
    if (operacion && !reiniciar) calcular();
    guardado = parseFloat(actual); operacion = b.dataset.op; reiniciar = true;
  } else {
    switch (b.dataset.accion) {
      case "igual": calcular(); break;
      case "limpiar": actual = "0"; guardado = null; operacion = null; reiniciar = false; break;
      case "signo": actual = formatear(Calc.multiplicar(parseFloat(actual), -1)); break;
      case "raiz": unaria("raizCuadrada"); break;
      case "exp": unaria("exponencial"); break;
    }
  }
  mostrar();
});
