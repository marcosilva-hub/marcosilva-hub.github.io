const botao = document.querySelector("#botao-apresentacao");

const mensagem = document.querySelector("#mensagem-extra");

botao.addEventListener("click", function () {

    mensagem.hidden = !mensagem.hidden;

    const expandido = !mensagem.hidden;

    botao.setAttribute("aria-expanded", expandido);

    if (expandido) {
        botao.textContent = "Ocultar mensagem";      
    } else {
        botao.textContent = "Conheça minha proposta";
    }
    
});