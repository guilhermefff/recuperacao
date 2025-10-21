// Obtem o elemento do botao peo seu id 
const meuBotao = document.getElementById('meuBotao');

// aiciona um "ouvinte de evento" (event litener) ao botao 
// quando o botao for clicado, a funcao sera executda 
meuBotao.addEventListener('click',function(){
    //exibe um alerta no navegador 
    alert('voce clicou e ativou o javaScript!');
});