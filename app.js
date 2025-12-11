let quantidadeNumeros;
let numeroInicial;
let numeroFinal;
let numeroEscolhido;
let resultado = document.getElementById('resultado');

function sortear() {
let numerosSorteados  = [];
quantidadeNumeros = parseInt(document.getElementById('quantidade').value);
numeroInicial     = parseInt(document.getElementById('de').value);
numeroFinal       = parseInt(document.getElementById('ate').value);

if(quantidadeNumeros > (numeroInicial - numeroFinal + 1)){
    alert(`Quantidade de números escolhida ${quantidadeNumeros} é maior que o númeo maximo definido ${numeroFinal}`);
    limparVariaveis();
    return;
}

for(let ix = 0 ; ix < quantidadeNumeros; ix++)    {
    numeroEscolhido = sorteiaNumero(numeroInicial, numeroFinal);
    while (numerosSorteados.includes(numeroEscolhido)){
        numeroEscolhido = sorteiaNumero(numeroInicial, numeroFinal);
    }    
    numerosSorteados.push(numeroEscolhido);
}
resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${numerosSorteados}</label>`;    

trocaStatusBotao();
}

function sorteiaNumero(min, max){    
 return parseInt(Math.random() * (max - min + 1) + min);
}
function reiniciar(){
    limparVariaveis();
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`;    
    trocaStatusBotao();    
}

function trocaStatusBotao(){
    let botaoReiniciar = document.getElementById('btn-reiniciar');
    let botaoSortear   = document.getElementById('btn-sortear');

    if (botaoReiniciar.classList.contains('container__botao-desabilitado')){
        botaoReiniciar.classList.remove('container__botao-desabilitado');
        botaoReiniciar.classList.add('container__botao');
    } else{ botaoReiniciar.classList.remove('container__botao');
            botaoReiniciar.classList.add('container__botao-desabilitado');

    }
    if (botaoSortear.classList.contains('container__botao-desabilitado')){
        botaoSortear.classList.remove('container__botao-desabilitado');
        botaoSortear.classList.add('container__botao');
    } else{ botaoSortear.classList.remove('container__botao');
            botaoSortear.classList.add('container__botao-desabilitado');

    }    
}

function limparVariaveis(){
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    numeroEscolhido = '';   
    document.getElementById('quantidade').focus();

}