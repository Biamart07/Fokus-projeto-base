// Seleciona o botão "Adicionar nova tarefa".
const botaoAdicionarTarefa = document.querySelector('.app__button--add-task');
// Seleciona o formulário de adição de tarefa.
const formularioAdicionarTarefa = document.querySelector('.app__form-add-task');
// Seleciona a área de texto para inserir a descrição da tarefa.
const textArea = document.querySelector('.app__form-textarea');
// Seleciona a lista (<ul>) onde as tarefas serão exibidas.
const ulTarefas = document.querySelector('.app__section-task-list');
// Seleciona o parágrafo que exibe a descrição da tarefa em andamento.
const paragrafoDescricaoTarefa = document.querySelector('.app__section-active-task-description');

// Seleciona os botões para remover tarefas concluídas e todas as tarefas.
const botaoRemoverConcluidas = document.querySelector('#btn-remover-concluidas');
const botaoRemoverTodas = document.querySelector('#btn-remover-todas');

// Carrega as tarefas do localStorage ou inicializa um array vazio.
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
// Variáveis para rastrear a tarefa selecionada e seu elemento <li>.
let tarefaSelecionada = null;
let liTarefaSelecionada = null;

// Função para salvar a lista de tarefas no localStorage.
function atualizarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

// Função para criar o elemento HTML de uma tarefa.
function criarTarefa(tarefa) {
    const li = document.createElement('li');
    li.classList.add('app__section-task-list-item');

    const svg = document.createElement('svg');
    svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>
    `;

    const paragrafo = document.createElement('p');
    paragrafo.classList.add('app__section-task-list-item-description');
    paragrafo.textContent = tarefa.descricao;

    const botao = document.createElement('button');
    botao.classList.add('app_button-edit');

    // Função de clique para editar a tarefa.
    botao.onclick = () => {
       const novaDescricao = prompt('Editar tarefa');
       if (novaDescricao) {
        paragrafo.textContent = novaDescricao; // Atualiza a descrição na tela.
        tarefa.descricao = novaDescricao; // Atualiza a descrição no objeto da tarefa.
        atualizarTarefas(); // Salva as alterações.
       }
    };

    const imagemBotao = document.createElement('img');
    imagemBotao.setAttribute('src', '/imagens/edit.png');
    botao.append(imagemBotao);

    li.append(svg, paragrafo, botao);

    if (tarefa.completada) {
        // Se a tarefa já estiver completa, adiciona a classe correspondente e desabilita o botão de editar.
        li.classList.add('app__section-task-list-item-complete');
        botao.setAttribute('disabled', true);
    } else {
        // Adiciona um evento de clique para selecionar uma tarefa.
        li.onclick = () => {
            // Remove a classe 'active' de qualquer outra tarefa selecionada.
            document.querySelectorAll('.app__section-task-list-item-active').forEach(item => {
                item.classList.remove('app__section-task-list-item-active');
            });
            // Se a tarefa clicada já estava selecionada, desmarca ela.
            if (tarefaSelecionada == tarefa) {
                paragrafoDescricaoTarefa.textContent = '';
                tarefaSelecionada = null;
                liTarefaSelecionada = null;
                return;
            }
            // Define a tarefa clicada como a tarefa selecionada.
            tarefaSelecionada = tarefa;
            liTarefaSelecionada = li;
            paragrafoDescricaoTarefa.textContent = tarefa.descricao;
            li.classList.add('app__section-task-list-item-active');
        };
    }

    return li;
}

// Alterna a visibilidade do formulário ao clicar no botão "Adicionar nova tarefa".
botaoAdicionarTarefa.addEventListener('click', () => {
    formularioAdicionarTarefa.classList.toggle('hidden');
});

// Lida com o envio do formulário para adicionar uma nova tarefa.
formularioAdicionarTarefa.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Impede o recarregamento da página.
    const tarefa = {
        descricao: textArea.value
    };
    tarefas.push(tarefa); // Adiciona a nova tarefa ao array.
    const elementoTarefa = criarTarefa(tarefa);
    ulTarefas.append(elementoTarefa); // Adiciona o elemento da tarefa na lista.
    atualizarTarefas(); // Salva a nova lista de tarefas.
    textArea.value = ''; // Limpa o campo de texto.
    formularioAdicionarTarefa.classList.add('hidden'); // Esconde o formulário.
});

// Renderiza todas as tarefas salvas ao carregar a página.
tarefas.forEach(tarefa => {
    const elementoTarefa = criarTarefa(tarefa);
    ulTarefas.append(elementoTarefa);
});

// Ouve o evento 'FocoFinalizado' disparado pelo script.js.
document.addEventListener('FocoFinalizado', () => {
    if (tarefaSelecionada && liTarefaSelecionada) {
        // Marca a tarefa selecionada como concluída.
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active');
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete');
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', true);
        tarefaSelecionada.completada = true;
        atualizarTarefas();
    }
});

// Função para remover tarefas (apenas concluídas ou todas).
const removerTarefas = (somenteCompletas) => {
    // Define o seletor CSS com base no parâmetro.
    const seletor = somenteCompletas ? '.app__section-task-list-item-complete' : '.app__section-task-list-item';
    // Remove os elementos da tela.
    document.querySelectorAll(seletor).forEach(item => {
        item.remove();
    });
    // Atualiza o array de tarefas, mantendo apenas as não concluídas ou limpando tudo.
    tarefas = somenteCompletas ? tarefas.filter(tarefa => !tarefa.completada) : [];
    atualizarTarefas();
};

// Adiciona os eventos de clique aos botões de remoção.
botaoRemoverConcluidas.onclick = () => removerTarefas(true);
botaoRemoverTodas.onclick = () => removerTarefas(false);