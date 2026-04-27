function verificarSenha() {
    var senha = document.getElementById("senha").value;
    var resultado = document.getElementById("resultado");
    var tamanho = senha.length;

    if (tamanho < 6) {
        resultado.innerHTML = "Senha <strong>Fraca</strong> <br>(" + tamanho + " caracteres)";
    } else {
        resultado.innerHTML = "Senha <strong>Forte</strong> <br>(" + tamanho + " caracteres)";
    }
}
