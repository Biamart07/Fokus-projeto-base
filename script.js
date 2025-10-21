//Variável para pegar a tag html
const html = document.querySelector('html');

//Variaveis para pegar elementos que precisam ser alterados
const banner = document.querySelector('.app__image');
const focoBtn = document.querySelector('.app__card-button--foco');
const curtoBtn = document.querySelector('.app__card-button--curto');
const longoBtn = document.querySelector('.app__card-button--longo');
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const startPauseBtn = document.querySelector('#start-pause');
const iniciarOuPausarBtn = document.querySelector('#start-pause span');
const imagemBotao = document.querySelector('.app__card-primary-butto-icon');
const tempoNaTela = document.querySelector('#timer');

const musicaFocoInput = document.querySelector('#alternar-musica');
const musica = new Audio('/sons/luna-rise-part-one.mp3');
musica.loop = true;

const inicia = new Audio('/sons/play.wav');
const pausa = new Audio('/sons/pause.mp3');
const beep = new Audio('/sons/beep.mp3');

let tempoDecorridoEmSegundos = 1500;
let intervaloId = null;

//Metodo change utilizado para trabalhar com checkboxs
musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
})

//Mudar cor de background e imagem de acordo com botão ao clique
focoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 1500;
    alterarContexto('foco');
    focoBtn.classList.add('active');
})

curtoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 300;
    alterarContexto('descanso-curto');
    curtoBtn.classList.add('active');

})    

longoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900;
    alterarContexto('descanso-longo');
    longoBtn.classList.add('active');
})

//Função para realizar as alterações
//Metodo classList adiciona e remove classes
function alterarContexto(contexto) {
    mostrarTempo();
    botoes.forEach(function (contexto){
        contexto.classList.remove('active');
    })
    html.setAttribute('data-contexto', contexto);
    banner.setAttribute('src', `imagens/${contexto}.png`);
    switch (contexto) {
        case "foco":
            titulo.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case "descanso-curto":
            titulo.innerHTML = `Que tal dar uma respirada?,<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>`
            break;
        case "descanso-longo":
            titulo.innerHTML = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa!</strong>`
            break;           
        default:
            break;
    }
}

//Função para contagem de tempo do temporizador
const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0) {
        beep.play();
        const focoAtivo = html.getAttribute('data-contexto') === 'foco';
        if (focoAtivo) {
            const evento = new CustomEvent('FocoFinalizado');
            document.dispatchEvent(evento);
        }
        parar();
        return;
    }
    tempoDecorridoEmSegundos -= 1;
    mostrarTempo();
}

startPauseBtn.addEventListener('click', iniciarOuPausar);

function iniciarOuPausar() {
    if (intervaloId) {
        pausa.play();
        parar();
        return;
    }
    inicia.play();
    intervaloId = setInterval(contagemRegressiva, 1000);
    // textContent é um método parar alterar texto, mas não aceita dentro deles tag html igual o innerHTML
    iniciarOuPausarBtn.textContent = 'Pausar';
    imagemBotao.setAttribute('src', 'imagens/pause.png')
}

function parar() {
    clearInterval(intervaloId);
    iniciarOuPausarBtn.textContent = 'Começar';
    imagemBotao.setAttribute('src', 'imagens/play_arrow.png')
    intervaloId = null;
}

//Função para mostrar tempo na tela

function mostrarTempo() {
    //new Date formata o código para aparecer como um cronômetro em minutos
    const tempo = new Date(tempoDecorridoEmSegundos * 1000);
    const tempoFormatado = tempo.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'})
    tempoNaTela.innerHTML = `${tempoFormatado}`
}

mostrarTempo();