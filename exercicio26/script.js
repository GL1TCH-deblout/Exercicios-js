var tarefas = [];

function exibirTarefas() {
    var lista = document.getElementById("listaTarefas");

    if (tarefas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
        return;
    }

    var html = "<strong>Tarefas cadastradas:</strong><br><br>";
    for (var i = 0; i < tarefas.length; i++) {
        html += (i + 1) + ". " + tarefas[i];
        html += " <button onclick=\"editarTarefa(" + i + ")\">Editar</button>";
        html += " <button onclick=\"deletarTarefa(" + i + ")\">Deletar</button>";
        html += "<br><br>";
    }
    lista.innerHTML = html;
}

function adicionarTarefa() {
    var tarefa = document.getElementById("tarefa").value;
    var resultado = document.getElementById("resultado");

    if (tarefa === "") {
        resultado.innerHTML = "Por favor, digite uma tarefa!";
        return;
    }

    tarefas.push(tarefa);
    document.getElementById("tarefa").value = "";
    resultado.innerHTML = "Tarefa cadastrada com sucesso!";
    exibirTarefas();
}

function editarTarefa(indice) {
    var novoTexto = prompt("Editar tarefa:", tarefas[indice]);

    if (novoTexto !== null && novoTexto !== "") {
        tarefas[indice] = novoTexto;
        document.getElementById("resultado").innerHTML = "Tarefa editada com sucesso!";
        exibirTarefas();
    }
}

function deletarTarefa(indice) {
    var confirmar = confirm("Deseja realmente deletar a tarefa: \"" + tarefas[indice] + "\"?");

    if (confirmar) {
        tarefas.splice(indice, 1);
        document.getElementById("resultado").innerHTML = "Tarefa deletada!";
        exibirTarefas();
    }
}
