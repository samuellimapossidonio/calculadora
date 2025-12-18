// =========================
// VARIÁVEIS GERAIS
// =========================
let ligado = false;
let primeiroNumero = "";
let operador = "";
let segundoNumero = "";

const display = document.getElementById("display");
const foto = document.getElementById("foto");

// =========================
// FUNÇÃO ON / OFF
// =========================
function ligar() {
    ligado = !ligado;

    if (ligado) {
        foto.src = "img/on.jpg";
        display.innerText = "0";
        primeiroNumero = "";
        operador = "";
        segundoNumero = "";
    } else {
        foto.src = "img/off.jpg";
        display.innerText = "";
        primeiroNumero = "";
        operador = "";
        segundoNumero = "";
    }
}

// =========================
// DIGITAR NÚMEROS
// =========================
function digitarNumero(num) {
    if (!ligado) return;

    // Impedir dois pontos decimais
    if (num === ".") {
        if (operador === "" && primeiroNumero.includes(".")) return;
        if (operador !== "" && segundoNumero.includes(".")) return;
    }

    if (operador === "") {
        primeiroNumero += num;
        display.innerText = primeiroNumero;
    } else {
        segundoNumero += num;
        display.innerText = segundoNumero;
    }
}

// =========================
// ESCOLHER OPERADOR
// =========================
function escolherOperador(op) {
    if (!ligado) return;
    if (primeiroNumero === "") return;

    operador = op;
}

// =========================
// CALCULAR RESULTADO
// =========================
function calcular() {
    if (!ligado) return;
    if (primeiroNumero === "" || operador === "" || segundoNumero === "") return;

    let n1 = parseFloat(primeiroNumero);
    let n2 = parseFloat(segundoNumero);
    let resultado = 0;

    switch(operador) {
        case "+": resultado = n1 + n2; break;
        case "-": resultado = n1 - n2; break;
        case "*": resultado = n1 * n2; break;
        case "/":
            if (n2 === 0) {
                display.innerText = "Erro";
                primeiroNumero = "";
                operador = "";
                segundoNumero = "";
                return;
            }
            resultado = n1 / n2;
            break;
    }

    display.innerText = resultado;

    // Prepara para novo cálculo
    primeiroNumero = resultado.toString();
    operador = "";
    segundoNumero = "";
}

// =========================
// CONECTAR BOTÕES
// =========================
document.getElementById("btn0").onclick = () => digitarNumero("0");
document.getElementById("btn1").onclick = () => digitarNumero("1");
document.getElementById("btn2").onclick = () => digitarNumero("2");
document.getElementById("btn3").onclick = () => digitarNumero("3");
document.getElementById("btn4").onclick = () => digitarNumero("4");
document.getElementById("btn5").onclick = () => digitarNumero("5");
document.getElementById("btn6").onclick = () => digitarNumero("6");
document.getElementById("btn7").onclick = () => digitarNumero("7");
document.getElementById("btn8").onclick = () => digitarNumero("8");
document.getElementById("btn9").onclick = () => digitarNumero("9");
document.getElementById("dot").onclick = () => digitarNumero(".");

document.getElementById("soma").onclick = () => escolherOperador("+");
document.getElementById("sub").onclick = () => escolherOperador("-");
document.getElementById("mult").onclick = () => escolherOperador("*");
document.getElementById("divi").onclick = () => escolherOperador("/");

document.getElementById("igual").onclick = () => calcular();
