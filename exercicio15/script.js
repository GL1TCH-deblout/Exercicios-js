var segundos = 0;
var minutos = 0;
var horas = 0;
var intervalo = null;

function iniciar() {
    if (intervalo !== null) return;

    intervalo = setInterval(function () {
        segundos++;

        if (segundos >= 60) {
            segundos = 0;
            minutos++;
        }

        if (minutos >= 60) {
            minutos = 0;
            horas++;
        }

        atualizar();
    }, 1000);
}

function pausar() {
    clearInterval(intervalo);
    intervalo = null;
}

function reiniciar() {
    clearInterval(intervalo);
    intervalo = null;
    segundos = 0;
    minutos = 0;
    horas = 0;
    atualizar();
}

function atualizar() {
    var h = String(horas).padStart(2, "0");
    var m = String(minutos).padStart(2, "0");
    var s = String(segundos).padStart(2, "0");

    document.getElementById("tempo").innerHTML = h + ":" + m + ":" + s;
}
