function cadastrar() {
    var nome = document.getElementById("nome").value;
    var idade = document.getElementById("idade").value;
    var email = document.getElementById("email").value;
    var resultado = document.getElementById("resultado");

    resultado.innerHTML =
        "<strong>Dados Cadastrados:</strong><br>" +
        "Nome: " + nome + "<br>" +
        "Idade: " + idade + " anos<br>" +
        "E-mail: " + email;
}
