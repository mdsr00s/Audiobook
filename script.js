const botaoPlayPause = document.getElementById("play-pause");
const audio = document.getElementById("audio-capitulo");
const botaoProximo = document.getElementById("proximo");
const botaoAnterior = document.getElementById("anterior");
const capitulosTotais = 10;

let tocando = false;
let capituloAtual = 1;


function play(){
    audio.play();
    tocando = true;

    botaoPlayPause.classList.add('tocando');
}

function pause(){
    audio.pause();
    tocando = false;

    botaoPlayPause.classList.remove('tocando');
}

function tocarOuPausar(){
    if(tocando === true){
        pause();
    } else{
        play();
    }
}

function proximoCapitulo() {

    pause();

    if(capituloAtual < capitulosTotais){
        capituloAtual = capituloAtual + 1;
    }else{
        capituloAtual = 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";

    play();
}

function capituloAnterior() {

    pause();

    if( capituloAtual === 1 ){
        capituloAtual = capitulosTotais;
    } else{
        capituloAtual = capituloAtual - 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";

    play();
}

botaoPlayPause.addEventListener('click', tocarOuPausar);
botaoProximo.addEventListener('click', proximoCapitulo);
botaoAnterior.addEventListener('click', capituloAnterior);