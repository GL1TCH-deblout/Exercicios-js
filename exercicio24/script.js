var intervalo = null;
var corAtual = 0;

function limparLuzes() {
    document.getElementById("vermelho").className = "luz";
    document.getElementById("amarelo").className = "luz";
    document.getElementById("verde").className = "luz";
}

function trocarCor() {
    limparLuzes();
    var resultado = document.getElementById("resultado");

    if (corAtual === 0) {
        document.getElementById("verde").className = "luz verde-ativo";
        resultado.innerHTML = "Sinal: <strong>VERDE</strong> - Pode seguir!";
    } else if (corAtual === 1) {
        document.getElementById("amarelo").className = "luz amarelo-ativo";
        resultado.innerHTML = "Sinal: <strong>AMARELO</strong> - Atenção!";
    } else {
        document.getElementById("vermelho").className = "luz vermelho-ativo";
        resultado.innerHTML = "Sinal: <strong>VERMELHO</strong> - Pare!";
    }

    corAtual = (corAtual + 1) % 3;
}

function iniciarSemaforo() {
    if (intervalo !== null) {
        return;
    }
    trocarCor();
    intervalo = setInterval(trocarCor, 2000);
    document.getElementById("resultado").innerHTML = "Semáforo iniciado!";
}

function pararSemaforo() {
    clearInterval(intervalo);
    intervalo = null;
    limparLuzes();
    corAtual = 0;
    document.getElementById("resultado").innerHTML = "Semáforo parado.";
}
