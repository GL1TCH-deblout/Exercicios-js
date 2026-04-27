function calcular(operacao) {
    var numero1 = Number(document.getElementById("numero1").value);
    var numero2 = Number(document.getElementById("numero2").value);
    var resultado = document.getElementById("resultado");
    var valor = 0;

    if (operacao === "somar") {
        valor = numero1 + numero2;
        resultado.innerHTML = numero1 + " + " + numero2 + " = <strong>" + valor + "</strong>";
    } else if (operacao === "subtrair") {
        valor = numero1 - numero2;
        resultado.innerHTML = numero1 + " - " + numero2 + " = <strong>" + valor + "</strong>";
    } else if (operacao === "multiplicar") {
        valor = numero1 * numero2;
        resultado.innerHTML = numero1 + " x " + numero2 + " = <strong>" + valor + "</strong>";
    } else if (operacao === "dividir") {
        if (numero2 === 0) {
            resultado.innerHTML = "Não é possível dividir por zero!";
        } else {
            valor = numero1 / numero2;
            resultado.innerHTML = numero1 + " / " + numero2 + " = <strong>" + valor.toFixed(2) + "</strong>";
        }
    }
}
