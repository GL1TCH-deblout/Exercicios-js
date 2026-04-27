function converter() {
    var reais = Number(document.getElementById("reais").value);
    var cotacao = Number(document.getElementById("cotacao").value);
    var resultado = document.getElementById("resultado");

    if (cotacao <= 0) {
        resultado.innerHTML = "Informe uma cotação válida!";
        return;
    }

    var dolares = reais / cotacao;

    resultado.innerHTML = "R$ " + reais.toFixed(2) + " = <strong>US$ " + dolares.toFixed(2) + "</strong>";
}
