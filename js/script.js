const botao = document.querySelector("#botao-apresentacao");

const mensagem = document.querySelector("#mensagem-extra");

botao.addEventListener("click", function () {

    mensagem.hidden = !mensagem.hidden;

    if (mensagem.hidden) {
        botao.textContent = "Conhecça minha proposta";      
    } else {
        botao.textContent = "Ocultar mensagem";
    }
    
});