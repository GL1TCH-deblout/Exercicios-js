var nomes = [];

function exibirLista(lista) {
    var resultado = document.getElementById("resultado");
    if (lista.length === 0) {
        resultado.innerHTML = "Nenhum nome adicionado.";
        return;
    }
    var html = "<strong>Lista de nomes:</strong><br>";
    for (var i = 0; i < lista.length; i++) {
        html += (i + 1) + ". " + lista[i] + "<br>";
    }
    resultado.innerHTML = html;
}

function adicionarNome() {
    var nome = document.getElementById("nome").value;

    if (nome === "") {
        document.getElementById("resultado").innerHTML = "Por favor, digite um nome!";
        return;
    }

    nomes.push(nome);
    document.getElementById("nome").value = "";
    exibirLista(nomes);
}

function ordenarNomes() {
    if (nomes.length === 0) {
        document.getElementById("resultado").innerHTML = "A lista está vazia!";
        return;
    }

    nomes.sort(function(a, b) {
        return a.localeCompare(b, "pt-BR");
    });

    var resultado = document.getElementById("resultado");
    var html = "<strong>Nomes em ordem alfabética:</strong><br>";
    for (var i = 0; i < nomes.length; i++) {
        html += (i + 1) + ". " + nomes[i] + "<br>";
    }
    resultado.innerHTML = html;
}

function limparLista() {
    nomes = [];
    document.getElementById("resultado").innerHTML = "Lista limpa!";
}
