function analisar() {
    var texto = document.getElementById("texto").value;
    var resultado = document.getElementById("resultado");

    var caracteres = texto.length;

    var palavras = 0;
    if (texto.trim() !== "") {
        palavras = texto.trim().split(/\s+/).length;
    }

    var maiusculas = 0;
    for (var i = 0; i < texto.length; i++) {
        if (texto[i] >= "A" && texto[i] <= "Z") {
            maiusculas++;
        }
    }

    resultado.innerHTML =
        "Caracteres: <strong>" + caracteres + "</strong><br>" +
        "Palavras: <strong>" + palavras + "</strong><br>" +
        "Letras maiúsculas: <strong>" + maiusculas + "</strong>";
}
