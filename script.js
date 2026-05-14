let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

let diaAtual = '';
let tarefaArrastada = null;

function abrirModal(dia) {
  diaAtual = dia;
  document.getElementById('modal').classList.remove('hidden');
}

function fecharModal() {
  document.getElementById('modal').classList.add('hidden');
}

function salvarTarefa() {
  const titulo = document.getElementById('titulo').value;
  const descricao = document.getElementById('descricao').value;
  const prioridade = document.getElementById('prioridade').value;

  if (!titulo) return;

  const tarefa = {
    id: Date.now(),
    titulo,
    descricao,
    prioridade,
    concluida: false,
    dia: diaAtual
  };

  tarefas.push(tarefa);

  salvarLocalStorage();
  renderizar();
  fecharModal();
}

function salvarLocalStorage() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function renderizar() {
  document.querySelectorAll('.tarefas').forEach(coluna => {
    coluna.innerHTML = '';
  });

  tarefas.forEach(tarefa => {
    const coluna = document.querySelector(
      `[data-dia="${tarefa.dia}"] .tarefas`
    );

    const div = document.createElement('div');

    div.className = `tarefa ${tarefa.prioridade}`;

    if (tarefa.concluida) {
      div.classList.add('concluida');
    }

    div.draggable = true;

    div.innerHTML = `
      <h4>${tarefa.titulo}</h4>
      <p>${tarefa.descricao}</p>

      <button onclick="toggleConcluida(${tarefa.id})">
        ${tarefa.concluida ? 'Desfazer' : 'Concluir'}
      </button>

      <button onclick="editarTarefa(${tarefa.id})">
        Editar
      </button>

      <button onclick="deletarTarefa(${tarefa.id})">
        Excluir
      </button>
    `;

    div.addEventListener('dragstart', () => {
      tarefaArrastada = tarefa.id;
    });

    coluna.appendChild(div);
  });

  atualizarProgresso();
}

function toggleConcluida(id) {
  tarefas = tarefas.map(tarefa => {
    if (tarefa.id === id) {
      tarefa.concluida = !tarefa.concluida;
    }

    return tarefa;
  });

  salvarLocalStorage();
  renderizar();
}

function deletarTarefa(id) {
  tarefas = tarefas.filter(tarefa => tarefa.id !== id);

  salvarLocalStorage();
  renderizar();
}

function editarTarefa(id) {
  const novoTitulo = prompt('Novo título');

  tarefas = tarefas.map(tarefa => {
    if (tarefa.id === id) {
      tarefa.titulo = novoTitulo;
    }

    return tarefa;
  });

  salvarLocalStorage();
  renderizar();
}

function atualizarProgresso() {
  const total = tarefas.length;

  const concluidas = tarefas.filter(
    tarefa => tarefa.concluida
  ).length;

  const porcentagem = total
    ? (concluidas / total) * 100
    : 0;

  document.getElementById('progressoBarra').style.width =
    `${porcentagem}%`;

  document.getElementById('contador').innerText =
    `${concluidas} tarefas concluídas`;
}

const colunas = document.querySelectorAll('.dia');

colunas.forEach(coluna => {
  coluna.addEventListener('dragover', e => {
    e.preventDefault();
  });

  coluna.addEventListener('drop', () => {
    const dia = coluna.dataset.dia;

    tarefas = tarefas.map(tarefa => {
      if (tarefa.id === tarefaArrastada) {
        tarefa.dia = dia;
      }

      return tarefa;
    });

    salvarLocalStorage();
    renderizar();
  });
});

const toggleTheme = document.getElementById('toggleTheme');

toggleTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

renderizar();