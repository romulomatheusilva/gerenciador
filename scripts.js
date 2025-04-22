// Função para gerenciar o clique no botão
const btnMudarFundo = document.getElementById('mudar-fundo');

// Lista de cores para o fundo
const cores = ['#f5f5f5', 'aqua', 'blueviolet', '#ff6347', '#98fb98'];
let corAtual = 0;

// Função para mudar a cor de fundo
btnMudarFundo.addEventListener('click', function() {
    // Alterar a cor do fundo
    document.body.style.backgroundColor = cores[corAtual];

    // Atualiza a cor para a próxima
    corAtual = (corAtual + 1) % cores.length;
});
