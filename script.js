let alunos = [];

window.onload = function () {
    this.document.getElementById("nome").focus();
}

document.getElementById("adicionar").addEventListener('click', function () {
    let valorNome = document.getElementById("nome").value;
    let valorNota1 = document.getElementById("nota1").value;
    let valorNota2 = document.getElementById("nota2").value;

    if (valorNome === "") {
        alert("Digite o nome do aluno!");
        return;
    }

    if ((valorNota1 === "") || (valorNota2 === "") || (valorNota1 > 10) || (valorNota2 > 10)) {
        alert("Digite uma nota válida!");
        limparCampos();
        return;
    }

    let valorMedia = ((Number(valorNota1) + Number(valorNota2)) / 2);

    let valorAprovado;

    if (valorMedia >= 7) {
        valorAprovado = "Aprovado.";
    } else {
        valorAprovado = "Reprovado."
    }

    let aluno = {
        nome: valorNome,
        nota1: Number(valorNota1),
        nota2: Number(valorNota2),
        media: Number(valorMedia),
        aprovado: valorAprovado
    };

    alunos.push(aluno);

    gerarGrafico();
    alert("Aluno cadastrado!");
});

document.getElementById("limpar").addEventListener('click', function () {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
});

//------LISTA---------
document.getElementById("listar").addEventListener('click', function () {
    document.getElementById("aviso").innerHTML = "<center><i>Todos os alunos cadastrados:<i><center> <br><br>";
    listarAlunos(alunos);
});

function listarAlunos(resultado) {
    let texto = resultado.map(f => `Nome: ${f.nome} || Média: ${f.media} || ${f.aprovado}`).join("<br>");
    document.getElementById("resultado").innerHTML = texto;
};
//------------------

//------GRÁFICO--------
function gerarGrafico() {
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");

    let valorNome = document.getElementById("nome").value;
    let valorNota1 = document.getElementById("nota1").value;
    let valorNota2 = document.getElementById("nota2").value;

    let valorMedia = ((Number(valorNota1) + Number(valorNota2)) / 2);

    // Limpa tela
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Altura das barras
    let altura1 = valorNota1 * 20;
    let altura2 = valorNota2 * 20;
    let alturaMedia = valorMedia * 20;

    // Barra nota 1
    ctx.fillStyle = "blue";
    ctx.fillRect(50, 250 - altura1, 80, altura1);

    // Barra nota 2
    ctx.fillStyle = "green";
    ctx.fillRect(180, 250 - altura2, 80, altura2);

    // Barra média
    ctx.fillStyle = "red";
    ctx.fillRect(310, 250 - alturaMedia, 80, alturaMedia);

    // Texto
    ctx.fillStyle = "black";
    ctx.font = "18px Arial";

    ctx.fillText("Nota 1", 55, 270);
    ctx.fillText("Nota 2", 185, 270)
    ctx.fillText("Média de " + valorNome, 320, 270);

    // Valores
    ctx.fillText(valorNota1, 75, 240 - altura1);
    ctx.fillText(valorNota2, 205, 240 - altura2);
    ctx.fillText(valorMedia.toFixed(1), 330, 240 - alturaMedia);

};