function mostrarTabuada() {
    var numero = Number(document.getElementById("numero").value);
    var resultado = document.getElementById("resultado");
    var texto = "";

    for (var i = 0; i <= 10; i++) {
        texto += numero + " x " + i + " = " + (numero * i) + "<br>";
    }

    resultado.innerHTML = texto;
}
