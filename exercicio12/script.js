var numeroSecreto = Math.floor(Math.random() * 100) + 1;
var tentativas = 0;

function tentar() {
    var palpite = Number(document.getElementById("palpite").value);
    var resultado = document.getElementById("resultado");
    tentativas++;

    if (palpite === numeroSecreto) {
        resultado.innerHTML = "Parabéns! 🎉 Você acertou!<br>O número era <strong>" + numeroSecreto + "</strong><br>Tentativas: <strong>" + tentativas + "</strong>";
    } else if (palpite < numeroSecreto) {
        resultado.innerHTML = "O número é <strong>maior</strong>! ⬆️<br>Tentativas: " + tentativas;
    } else {
        resultado.innerHTML = "O número é <strong>menor</strong>! ⬇️<br>Tentativas: " + tentativas;
    }

    document.getElementById("palpite").value = "";
}

function novoJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    document.getElementById("resultado").innerHTML = "Novo jogo iniciado! Tente adivinhar.";
    document.getElementById("palpite").value = "";
}
