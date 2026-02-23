function validar(){
    //CAPTAR AS VARIÁVEIS
    const idade = document.getElementById('idade').value;
    const nivel = document.getElementById('nivel').value;
    const msg = document.getElementById('mensagem');
    if (idade >= 16 && nivel > 5){
        msg.innerText = "Incrição aceita: categoria PRO";
        msg.style.color = "green";
    } else if (idade >= 16 && nivel <= 5){
        msg.innerText = "Incrição aceita: categoria Inciante";
        msg.style.color = "blue";
    }else {
        msg.innerText = "Incrição recusada: Idade mínima 16 anos";
        msg.style.color = "red"
    }
}
    // DESAFIO 1
function validarSenha() {
    let senha1 = document.getElementById("senha1").value;
    let senha2 = document.getElementById("senha2").value;

    if (senha1 === senha2 && senha1.length >= 8) {
        document.getElementById("resultadoSenha").innerText = "Inscrição válida ";
    } else {
        document.getElementById("resultadoSenha").innerText = "Senha inválida ";
    }
}

    // DESAFIO 2
function verificarDesconto() {
    let idade = parseInt(document.getElementById("idadeDesconto").value);
    let estudante = document.getElementById("estudante").checked;

    if (idade > 60 || estudante === true) {
        document.getElementById("resultadoDesconto").innerText = "Você ganhou desconto ";
    } else {
        document.getElementById("resultadoDesconto").innerText = "Sem desconto ";
    }
}

    // DESAFIO 3
function validarSistema() {
    let nome = document.getElementById("nome").value;
    let idade = parseInt(document.getElementById("idadeSistema").value);

    if (nome === "" || idade < 0) {
        document.getElementById("resultadoSistema").innerText = "Sistema bloqueado ";
    } else {
        document.getElementById("resultadoSistema").innerText = "Acesso permitido ";
    }
}


    