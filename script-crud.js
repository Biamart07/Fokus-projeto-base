//encontrar o botão adicionar tarefa
const botaoAdicionarTarefa = document.querySelector('.app__button--add-task');
//encontrar o formulário de adicionar tarefa
const formularioAdicionarTarefa = document.querySelector('.app__form-add-task');
//pega os dados digitados pelo usuário
const textArea = document.querySelector('.app__form-textarea');
//encontrar o Ul da lista de tarefas
const ulTarefas = document.querySelector('.app__section-task-list');

const paragrafoDescricaoTarefa = document.querySelector('.app__section-active-task-description');

const botaoRemoverConcluidas = document.querySelector('#btn-remover-concluidas');
const botaoRemoverTodas = document.querySelector('#btn-remover-todas');

//lista de tarefas
let tarefas = localStorage.getItem('tarefas') ? JSON.parse(localStorage.getItem('tarefas')) : [];

let tarefaSelecionada = null;
let liTarefaSelecionada = null;

function atualizarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}



function criarTarefa(tarefa) {
    const li = document.createElement('li');
    li.classList.add('app__section-task-list-item');

    const svg = document.createElement('svg');
    svg.innerHTML = `
            <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
                <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
            </svg>
    `
    const paragrafo = document.createElement('p');
    paragrafo.classList.add('app__section-task-list-item-description');
    paragrafo.textContent = tarefa.descricao;

    const botao = document.createElement('button');
    botao.classList.add('app_button-edit');

    botao.onclick = () => {
       const novaDescricao = prompt('Editar tarefa');
       if (novaDescricao) {
        //camada visual
        paragrafo.textContent = novaDescricao;
        //camada de dados
        tarefa.descricao = novaDescricao;
        atualizarTarefas();
       }
      
    }

    const imagemBotao = document.createElement('img');
    imagemBotao.setAttribute('src', '/imagens/edit.png');

    botao.append(imagemBotao);

    li.append(svg, paragrafo, botao);

    if (tarefa.completada) {
        li.classList.add('app__section-task-list-item-complete');
        botao.setAttribute('disabled', true);
    } else {
        li.onclick = () => {
            //remover o active ao clicar em outra tarefa
            document.querySelectorAll('.app__section-task-list-item-active').forEach(item => {
                item.classList.remove('app__section-task-list-item-active');
            })
            //remover estilos ao clicar na mesma tarefa 
            if (tarefaSelecionada == tarefa) {
                tarefaSelecionada = null;
                paragrafoDescricaoTarefa.textContent = '';
                liTarefaSelecionada = null;
                return
            }
            //adicionar active ao clique
            tarefaSelecionada = tarefa;
            liTarefaSelecionada = li;
            paragrafoDescricaoTarefa.textContent = tarefa.descricao;
            
            li.classList.add('app__section-task-list-item-active');
        }
    }


    return li;
}

//ao clicar no botao esconde ou aparece o formulario de adcionar tarefa
botaoAdicionarTarefa.addEventListener('click', () => {
    formularioAdicionarTarefa.classList.toggle('hidden');
});

//evento de adicionar tarefa do usuário
formularioAdicionarTarefa.addEventListener('submit', (evento) => {
    //preventDefault impede o comportando padrão do navegador
    //nesse caso o de recarregar a página com o evento submit
    evento.preventDefault();
    const tarefa = {
        descricao: textArea.value
    }
    tarefas.push(tarefa);
    const elementoTarefa = criarTarefa(tarefa);
    ulTarefas.append(elementoTarefa);
    //localStorage é um recurso do navegador que permite que um site ou aplicação web salve informações (dados) diretamente no computador do usuário
    //dessa forma os dados não desaparecem quando o navegador é fechado
    atualizarTarefas();
    textArea.value = '';
    formularioAdicionarTarefa.classList.add('hidden');
});

tarefas.forEach(tarefa => {
    const elementoTarefa = criarTarefa(tarefa);
    ulTarefas.append(elementoTarefa);
});

document.addEventListener('FocoFinalizado', () => {
    if (tarefaSelecionada && liTarefaSelecionada) {
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active');
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete');
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', true);
        tarefaSelecionada.completada = true;
        atualizarTarefas();
    }
})


const removerTarefas = (somenteCompletas) => {
    const seletor = somenteCompletas ? '.app__section-task-list-item-complete' : '.app__section-task-list-item';
    document.querySelectorAll(seletor).forEach(item => {
        item.remove();
    })

    tarefas = somenteCompletas ? tarefas.filter(tarefa => !tarefa.completada) : [];
    atualizarTarefas();
}

botaoRemoverConcluidas.onclick = () => removerTarefas(true);

botaoRemoverTodas.onclick = () => removerTarefas(false);