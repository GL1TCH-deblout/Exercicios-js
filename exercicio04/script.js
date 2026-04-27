function verificarIdade() {
    var idade = Number(document.getElementById("idade").value);
    var resultado = document.getElementById("resultado");
    var faixa = "";

    if (idade <= 11) {
        faixa = "Criança";
    } else if (idade <= 17) {
        faixa = "Adolescente";
    } else if (idade <= 59) {
        faixa = "Adulto";
    } else {
        faixa = "Idoso";
    }

    resultado.innerHTML = "Você é: <strong>" + faixa + "</strong>";
}
