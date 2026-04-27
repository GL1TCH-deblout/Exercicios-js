function gerarSenha() {
    var quantidade = Number(document.getElementById("quantidade").value);
    var resultado = document.getElementById("resultado");

    if (quantidade <= 0 || document.getElementById("quantidade").value === "") {
        resultado.innerHTML = "Informe uma quantidade válida!";
        return;
    }

    var caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
    var senha = "";

    for (var i = 0; i < quantidade; i++) {
        var posicao = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[posicao];
    }

    resultado.innerHTML = "Senha gerada: <strong>" + senha + "</strong>";
}
