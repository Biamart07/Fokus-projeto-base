// Seleciona o elemento HTML principal para manipulação de atributos de dados.
const html = document.querySelector('html');

// Seleciona os botões de modo (Foco, Descanso Curto, Descanso Longo).
const focoBtn = document.querySelector('.app__card-button--foco');
const curtoBtn = document.querySelector('.app__card-button--curto');
const longoBtn = document.querySelector('.app__card-button--longo');

// Seleciona o elemento do banner (imagem principal).
const banner = document.querySelector('.app__image');
// Seleciona o título principal da aplicação.
const titulo = document.querySelector('.app__title');
// Seleciona todos os botões de modo para manipulação de classes.
const botoes = document.querySelectorAll('.app__card-button');
// Seleciona o botão de iniciar/pausar o temporizador.
const startPauseBtn = document.querySelector('#start-pause');

// Seleciona o input checkbox para alternar a música.
const musicaFocoInput = document.querySelector('#alternar-musica');
// Cria um novo objeto de áudio para a música de fundo e a configura para tocar em loop.
const musica = new Audio('/sons/luna-rise-part-one.mp3');
musica.loop = true;

// Cria objetos de áudio para os sons de play, pause e o beep de finalização.
const inicia = new Audio('/sons/play.wav');
const pausa = new Audio('/sons/pause.mp3');
const beep = new Audio('/sons/beep.mp3');

// Seleciona o texto do botão de iniciar/pausar.
const iniciarOuPausarBtn = document.querySelector('#start-pause span');
// Seleciona o ícone do botão de iniciar/pausar.
const imagemBotao = document.querySelector('.app__card-primary-butto-icon');
// Seleciona o elemento que exibe o tempo na tela.
const tempoNaTela = document.querySelector('#timer');

// Define o tempo padrão para o modo Foco (25 minutos em segundos).
let tempoDecorridoEmSegundos = 1500;
// Variável para armazenar o ID do intervalo do temporizador.
let intervaloId = null;

// Adiciona um evento ao checkbox de música para tocar ou pausar a música.
musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
});

// Adiciona eventos de clique aos botões de modo para alterar o contexto e o tempo.
focoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 1500; // Define o tempo para 25 minutos.
    alterarContexto('foco');
    focoBtn.classList.add('active'); // Adiciona a classe 'active' ao botão clicado.
});

curtoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 300; // Define o tempo para 5 minutos.
    alterarContexto('descanso-curto');
    curtoBtn.classList.add('active');
});

longoBtn.addEventListener('click', () => {
    tempoDecorridoEmSegundos = 900; // Define o tempo para 15 minutos.
    alterarContexto('descanso-longo');
    longoBtn.classList.add('active');
});

// Função para alterar o contexto da aplicação (cores, imagem e texto).
function alterarContexto(contexto) {
    mostrarTempo(); // Atualiza a exibição do tempo.
    // Remove a classe 'active' de todos os botões de modo.
    botoes.forEach(function (contexto){
        contexto.classList.remove('active');
    });
    // Define o atributo 'data-contexto' no HTML para mudar o tema.
    html.setAttribute('data-contexto', contexto);
    // Altera a imagem do banner de acordo com o contexto.
    banner.setAttribute('src', `imagens/${contexto}.png`);
    // Altera o texto do título de acordo com o contexto.
    switch (contexto) {
        case "foco":
            titulo.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`;
            break;
        case "descanso-curto":
            titulo.innerHTML = `Que tal dar uma respirada?,<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>`;
            break;
        case "descanso-longo":
            titulo.innerHTML = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa!</strong>`;
            break;
        default:
            break;
    }
}

// Função da contagem regressiva do temporizador.
const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0) {
        beep.play(); // Toca o som de finalização.
        alert('Tempo finalizado!');
        const focoAtivo = html.getAttribute('data-contexto') === 'foco';
        if (focoAtivo) {
            // Dispara um evento personalizado quando o foco é finalizado.
            const evento = new CustomEvent('FocoFinalizado');
            document.dispatchEvent(evento);
        }
        parar(); // Para o temporizador.
        return;
    }
    tempoDecorridoEmSegundos -= 1; // Decrementa o tempo em 1 segundo.
    mostrarTempo(); // Atualiza a exibição do tempo.
}

// Adiciona o evento de clique ao botão principal para iniciar ou pausar o temporizador.
startPauseBtn.addEventListener('click', iniciarOuPausar);

// Função para iniciar ou pausar o temporizador.
function iniciarOuPausar() {
    if (intervaloId) {
        pausa.play(); // Toca o som de pausa.
        parar(); // Se o temporizador estiver rodando, ele para.
        return;
    }
    inicia.play(); // Toca o som de início.
    // Inicia a contagem regressiva a cada 1000 milissegundos (1 segundo).
    intervaloId = setInterval(contagemRegressiva, 1000);
    iniciarOuPausarBtn.textContent = 'Pausar'; // Altera o texto do botão.
    imagemBotao.setAttribute('src', 'imagens/pause.png'); // Altera o ícone do botão.
}

// Função para parar o temporizador.
function parar() {
    clearInterval(intervaloId); // Limpa o intervalo.
    iniciarOuPausarBtn.textContent = 'Começar'; // Restaura o texto do botão.
    imagemBotao.setAttribute('src', 'imagens/play_arrow.png'); // Restaura o ícone do botão.
    intervaloId = null; // Zera o ID do intervalo.
}

// Função para formatar e exibir o tempo na tela.
function mostrarTempo() {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000);
    const tempoFormatado = tempo.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'});
    tempoNaTela.innerHTML = `${tempoFormatado}`;
}

// Exibe o tempo inicial ao carregar a página.
mostrarTempo();