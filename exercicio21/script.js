function verificarNumero() {
    var input = document.getElementById("numero").value;
    var resultado = document.getElementById("resultado");

    if (input === "") {
        resultado.innerHTML = "Por favor, informe um número!";
        return;
    }

    var numero = Number(input);

    if (numero > 0) {
        resultado.innerHTML = "O número <strong>" + numero + "</strong> é <strong>positivo</strong>.";
    } else if (numero < 0) {
        resultado.innerHTML = "O número <strong>" + numero + "</strong> é <strong>negativo</strong>.";
    } else {
        resultado.innerHTML = "O número informado é <strong>zero</strong>.";
    }
}
