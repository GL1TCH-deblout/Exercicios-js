function verificarBissexto() {
    var input = document.getElementById("ano").value;
    var resultado = document.getElementById("resultado");

    if (input === "") {
        resultado.innerHTML = "Por favor, informe um ano!";
        return;
    }

    var ano = Number(input);

    if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
        resultado.innerHTML = "O ano <strong>" + ano + "</strong> é <strong>bissexto</strong>.";
    } else {
        resultado.innerHTML = "O ano <strong>" + ano + "</strong> <strong>não é bissexto</strong>.";
    }
}
