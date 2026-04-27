function verificar() {
    var numero = Number(document.getElementById("numero").value);
    var resultado = document.getElementById("resultado");

    if (numero % 2 === 0) {
        resultado.innerHTML = "O número <strong>" + numero + "</strong> é <strong>Par</strong>";
    } else {
        resultado.innerHTML = "O número <strong>" + numero + "</strong> é <strong>Ímpar</strong>";
    }
}
