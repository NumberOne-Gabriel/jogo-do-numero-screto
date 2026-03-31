//document.querySelector = selecionar o texto usamos o document para selecionar um texto. E o querySelector nós dizemos aonde vai selecionar neste texto.
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto'; //innerHTML dentro do html que dizer que vai informar dentro do titulo variavel o titulo

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um número entre 1 e 10';


let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();//aqui ele vai executar a função para gerar o numero aleatorio e armazenar na variavel
let tentativas = 1;

 


function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);//maneira de simplificar os lets acima
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() { //uma função precisa do nome e o {}
    let chute = document.querySelector ('input').value; //value é só para pegar o valor dentro do input
  
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled'); //pegar o elemento do ID especifico do html
    }else{
            if(chute > numeroSecreto){
                exibirTextoNaTela('p', 'O numero secreto é menor');
            }else{
                    exibirTextoNaTela('p', 'o numero secreto é maior');
            }
            tentativas++;
            LimparCampo();
        }
    }

function gerarNumeroAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);//return vai retornar qual numero secreto ele vai gerar, nessa função ele vai gerar o numero secreto
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

if(quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = [];
}
  
  if(listaDeNumerosSorteados.includes(numeroEscolhido)){ // o includes ele verifica se o numero escolhido está dentro da lista
    return gerarNumeroAleatorio();
} else{
    listaDeNumerosSorteados.push(numeroEscolhido); //push coloca na lista
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido;
}
}


function LimparCampo() {
    chute  = document.querySelector('input');
    chute.value = '';
    
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    LimparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);//desabilitar o botão quando começar o novo jogo
}

//lista é definida por let lista [Joao, pedro, gabriel] dentro do [] vai os elementos que começa com o indice 0
//frutas.pop(); o POP ele remove o ultimo elemento da lista
//console.log(frutas);