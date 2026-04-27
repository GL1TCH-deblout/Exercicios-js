function calcularDesconto() {
    var valor = Number(document.getElementById("valor").value);
    var resultado = document.getElementById("resultado");
    var desconto = 0;
    var porcentagem = "";

    if (valor <= 100) {
        desconto = 0;
        porcentagem = "Sem desconto";
    } else if (valor <= 500) {
        desconto = valor * 0.10;
        porcentagem = "10% de desconto";
    } else {
        desconto = valor * 0.20;
        porcentagem = "20% de desconto";
    }

    var valorFinal = valor - desconto;

    resultado.innerHTML =
        "Valor original: <strong>R$ " + valor.toFixed(2) + "</strong><br>" +
        porcentagem + "<br>" +
        "Desconto: <strong>R$ " + desconto.toFixed(2) + "</strong><br>" +
        "Valor final: <strong>R$ " + valorFinal.toFixed(2) + "</strong>";
}
