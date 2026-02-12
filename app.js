var listaNumSorteados = [];
var numLimite = 100;
var numSecreto = gerarNumAleatorio();
var tentativas = 1;
exibirMsgInicial();

function exibirTextoTela(tag, texto){
    var campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }  
}

function exibirMsgInicial(){
    exibirTextoTela('h1','Jogo do numero secreto');
    exibirTextoTela('p','Escolha um numero entre 1 e 100'); 

}

function verificarChute() {

    var chute = document.querySelector('input').value;
    console.log(chute == numSecreto);

    if (chute == numSecreto){
        exibirTextoTela('h1','BOUUAAAA Acertou!');

        var pTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        var msgTentativas = `Você descobriu o número secreto em ${tentativas} ${pTentativas}!`

        exibirTextoTela('p', msgTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else if(chute > numSecreto){
        exibirTextoTela('h1','Hummm...Quase lá!');
        exibirTextoTela('p','Tente um valor menor...');
        
    }else{
        exibirTextoTela('h1','Hummm...Quase lá!');
        exibirTextoTela('p','Tente um valor maior...');

    }
    tentativas++;
    limparCampo();
}

function gerarNumAleatorio(){

    var qtdElementosLista = listaNumSorteados.length;
    var numEscolhido = parseInt(Math.random() * numLimite + 1);

    if(qtdElementosLista == numLimite){
        listaNumSorteados = [];

    }

    if (listaNumSorteados.includes(numEscolhido)){
        return gerarNumAleatorio();
        
    }else{
        listaNumSorteados.push(numEscolhido);
        console.log(listaNumSorteados);
        return numEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function resetJogo(){
    numSecreto = gerarNumAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMsgInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}