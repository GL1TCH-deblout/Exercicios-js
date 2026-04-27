function calcularIMC() {
    var peso = Number(document.getElementById("peso").value);
    var altura = Number(document.getElementById("altura").value);
    var resultado = document.getElementById("resultado");

    var imc = peso / (altura * altura);
    var rotulo = "";

    if (imc < 18.5) {
        rotulo = "Abaixo do peso";
    } else if (imc <= 24.9) {
        rotulo = "Peso normal";
    } else if (imc <= 29.9) {
        rotulo = "Sobrepeso";
    } else {
        rotulo = "Obesidade";
    }

    resultado.innerHTML = "Seu IMC é: <strong>" + imc.toFixed(2) + "</strong><br>" + rotulo;
}
