function validarFormulario() {
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var mensagem = document.getElementById("mensagem").value;
    var resultado = document.getElementById("resultado");

    var erros = [];

    if (nome === "") {
        erros.push("O campo <strong>Nome</strong> está vazio!");
    }

    if (email === "") {
        erros.push("O campo <strong>E-mail</strong> está vazio!");
    }

    if (mensagem === "") {
        erros.push("O campo <strong>Mensagem</strong> está vazio!");
    }

    if (erros.length > 0) {
        resultado.innerHTML = erros.join("<br>");
        alert("Preencha todos os campos!\n\n" + erros.join("\n").replace(/<[^>]*>/g, ""));
    } else {
        resultado.innerHTML = "<strong>Formulário enviado com sucesso!</strong>";
        alert("Formulário enviado com sucesso!");
    }
}
