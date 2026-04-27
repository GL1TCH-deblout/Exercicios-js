var intervalo;

function iniciarContagem() {
    var numero = Number(document.getElementById("numero").value);
    var contador = document.getElementById("contador");


    clearInterval(intervalo);

    contador.innerHTML = numero;

    intervalo = setInterval(function () {
        numero--;
        contador.innerHTML = numero;

        if (numero <= 0) {
            clearInterval(intervalo);
            contador.innerHTML = "0 🎉";
        }
    }, 1000);
}
