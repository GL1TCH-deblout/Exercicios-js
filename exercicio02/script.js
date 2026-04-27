function calcular() {
    var numero = Number(document.getElementById("numero").value);
    var operacao = document.getElementById("operacao").value;
    var resultado = document.getElementById("resultado");
    var texto = "";

    for (var i = 0; i <= 10; i++) {
        if (operacao === "soma") {
            texto += numero + " + " + i + " = " + (numero + i) + "<br>";
        } else if (operacao === "subtracao") {
            texto += numero + " - " + i + " = " + (numero - i) + "<br>";
        } else if (operacao === "multiplicacao") {
            texto += numero + " x " + i + " = " + (numero * i) + "<br>";
        } else if (operacao === "divisao") {
            if (i === 0) {
                texto += numero + " / " + i + " = não é possível dividir por zero<br>";
            } else {
                texto += numero + " / " + i + " = " + (numero / i).toFixed(2) + "<br>";
            }
        }
    }

    resultado.innerHTML = texto;
}
