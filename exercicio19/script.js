function verificarDia() {
    var dataInput = document.getElementById("data").value;
    var resultado = document.getElementById("resultado");

    if (dataInput === "") {
        resultado.innerHTML = "Por favor, informe uma data!";
        return;
    }

    var partes = dataInput.split("-");
    var data = new Date(partes[0], partes[1] - 1, partes[2]);

    var dias = [
        "Domingo",
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado"
    ];

    var diaSemana = dias[data.getDay()];

    resultado.innerHTML = "O dia <strong>" + dataInput + "</strong> cai em um(a) <strong>" + diaSemana + "</strong>.";
}
