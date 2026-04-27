var produtos = [];

function exibirProdutos() {
    var lista = document.getElementById("listaProdutos");
    var resultado = document.getElementById("resultado");

    if (produtos.length === 0) {
        lista.innerHTML = "<p>Nenhum produto cadastrado.</p>";
        resultado.innerHTML = "";
        return;
    }

    var html = "<strong>Lista de Produtos:</strong><br><br>";
    var total = 0;

    for (var i = 0; i < produtos.length; i++) {
        html += (i + 1) + ". " + produtos[i].nome + " - R$ " + produtos[i].preco.toFixed(2) + "<br>";
        total += produtos[i].preco;
    }

    lista.innerHTML = html;
    resultado.innerHTML = "<strong>Valor total: R$ " + total.toFixed(2) + "</strong>";
}

function cadastrarProduto() {
    var nome = document.getElementById("nomeProduto").value;
    var preco = document.getElementById("precoProduto").value;
    var resultado = document.getElementById("resultado");

    if (nome === "") {
        resultado.innerHTML = "Informe o nome do produto!";
        return;
    }

    if (preco === "" || Number(preco) < 0) {
        resultado.innerHTML = "Informe um preço válido!";
        return;
    }

    produtos.push({
        nome: nome,
        preco: Number(preco)
    });

    document.getElementById("nomeProduto").value = "";
    document.getElementById("precoProduto").value = "";
    exibirProdutos();
}
