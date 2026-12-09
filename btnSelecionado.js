document.addEventListener("DOMContentLoaded", function() {
    const botoes = document.querySelectorAll('.btn-selecao');
    const slideArea = document.getElementById('SlideArea');
    const avaliacoesGoogle = document.getElementById('avaliacoesGoogle');

    function mostrarAba(idBotao) {
        if (idBotao === 'btn-selecao-01') {
            // AQUI ESTÁ A CORREÇÃO: Mudar para flex para não quebrar o layout dos cards
            if (slideArea) slideArea.style.display = 'flex'; 
            if (avaliacoesGoogle) avaliacoesGoogle.style.display = 'none';
        } else if (idBotao === 'btn-selecao-02') {
            if (slideArea) slideArea.style.display = 'none';
            
            // Se a área do Google também usar flex, mude aqui para 'flex'. 
            // Se for só texto, deixe 'block'.
            if (avaliacoesGoogle) avaliacoesGoogle.style.display = 'block'; 
        }
    }

    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            botoes.forEach(b => b.dataset.selected = "false");
            botao.dataset.selected = "true";
            mostrarAba(botao.id);
        });
    });

    const btnTrabalhos = document.getElementById('btn-selecao-01');
    if (btnTrabalhos) {
        btnTrabalhos.dataset.selected = "true";
        mostrarAba('btn-selecao-01');
    }
});