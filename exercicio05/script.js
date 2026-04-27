function calcularMedia() {
    var nota1 = Number(document.getElementById("nota1").value);
    var nota2 = Number(document.getElementById("nota2").value);
    var nota3 = Number(document.getElementById("nota3").value);
    var resultado = document.getElementById("resultado");

    var media = (nota1 + nota2 + nota3) / 3;
    var situacao = "";

    if (media >= 7) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    resultado.innerHTML = "Média: <strong>" + media.toFixed(2) + "</strong><br>" + situacao;
}
