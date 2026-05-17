let prioridadeAtual = "sem";
let tarefas = [];
let editandoIndex = null;

/* =========================
   ABRIR FORMULÁRIO
========================= */

function abrirFormulario() {
  editandoIndex = null;
  limparCampos();
  document.getElementById("formulario").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function abrirFormularioParaEditar(index) {
  editandoIndex = index;
  const t = tarefas[index];
  
  document.getElementById("nome").value = t.nome;
  document.getElementById("horas").value = t.horas;
  document.getElementById("valorHora").value = t.valorHora;
  document.getElementById("desconto").value = t.desconto;
  
  const elVerde = document.querySelector(".p-verde");
  const elAmarelo = document.querySelector(".p-amarelo");
  const elVermelho = document.querySelector(".p-vermelho");
  
  if (t.prioridade === 'sem') selecionarPrioridade(elVerde, 'sem');
  if (t.prioridade === 'media') selecionarPrioridade(elAmarelo, 'media');
  if (t.prioridade === 'alta') selecionarPrioridade(elVermelho, 'alta');

  document.getElementById("formulario").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}


/* =========================
   FECHAR FORMULÁRIO
========================= */

function fecharFormulario() {
  limparCampos();
  document.getElementById("formulario").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}


/* =========================
   PRIORIDADE
========================= */

function selecionarPrioridade(elemento, prioridade) {
  prioridadeAtual = prioridade;

  document.querySelectorAll(".prioridade")
    .forEach(item => item.classList.remove("selecionado"));

  elemento.classList.add("selecionado");
}


/* =========================
   SALVAR TAREFA
========================= */

function salvarTarefa() {
  const nome = document.getElementById("nome").value;
  const horas = Number(document.getElementById("horas").value);
  const valorHora = Number(document.getElementById("valorHora").value);
  const desconto = Number(document.getElementById("desconto").value);

  if (!nome || !horas || !valorHora) {
    alert("Preencha todos os campos obrigatórios (nome, horas, valor).");
    return;
  }

  let valor = horas * valorHora;

  /* DESCONTO */
  valor -= valor * (desconto / 100);

  /* URGÊNCIA */
  if (prioridadeAtual === "media") {
    valor += valor * 0.2;
  }
  if (prioridadeAtual === "alta") {
    valor += valor * 0.5;
  }

  const tarefa = {
    nome,
    horas,
    valorHora,
    desconto,
    valor,
    prioridade: prioridadeAtual
  };

  if (editandoIndex !== null) {
    tarefas[editandoIndex] = tarefa;
  } else {
    tarefas.push(tarefa);
  }

  renderizarTarefas();
  fecharFormulario();
}


function formatarMoeda(valor) {
  return valor.toFixed(2).replace('.', ',');
}

/* =========================
   RENDERIZAR TAREFAS
========================= */

function renderizarTarefas() {
  const lista = document.getElementById("listaTarefas");
  const resumo = document.getElementById("itensResumo");

  lista.innerHTML = "";
  resumo.innerHTML = "";

  let total = 0;

  tarefas.forEach((tarefa, index) => {
    total += tarefa.valor;

    let flagClass = "urg-verde";
    if (tarefa.prioridade === "media") {
      flagClass = "urg-amarelo";
    }
    if (tarefa.prioridade === "alta") {
      flagClass = "urg-vermelho";
    }

    let icone = `<div class="icone-urgencia ${flagClass}"><i class="fa-solid fa-flag"></i></div>`;

    const valorBruto = tarefa.horas * tarefa.valorHora;

    lista.innerHTML += `
      <div class="card-tarefa">
        <div>
          <h4>${tarefa.nome}</h4>
          <div class="subtexto-tarefa">
            <span>${tarefa.horas}h</span>
            <span>R$ ${formatarMoeda(tarefa.valorHora)}/h</span>
          </div>
        </div>
        <div class="acoes">
          <span class="valor">
            R$ ${formatarMoeda(tarefa.valor)}
          </span>
          ${icone}
          <span class="editar btn-acao btn-editar" onclick="abrirFormularioParaEditar(${index})">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(90deg);">
              <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path>
              <path d="m15 5 4 4"></path>
            </svg>
          </span>
          <span class="excluir btn-acao btn-excluir" onclick="removerTarefa(${index})">
            <i class="fa-regular fa-trash-can"></i>
          </span>
        </div>
      </div>
    `;

    resumo.innerHTML += `
      <div class="item-resumo">
        <div>
          <div style="margin-bottom: 2px;">${tarefa.nome}</div>
          <div class="subtexto-tarefa">
            <span>${tarefa.horas}h</span>
            <span>R$ ${formatarMoeda(tarefa.valorHora)}/h</span>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap: 15px;">
          <strong>R$ ${formatarMoeda(tarefa.valor)}</strong>
          ${icone}
        </div>
      </div>
    `;
  });

  document.getElementById("valorTotal").innerHTML = `R$ ${formatarMoeda(total)}`;
}


/* =========================
   REMOVER TAREFA
========================= */

function removerTarefa(index) {
  tarefas.splice(index, 1);
  renderizarTarefas();
}


/* =========================
   MOSTRAR / ESCONDER RESUMO
========================= */

function toggleResumo() {
  const resumo = document.getElementById("resumo");
  if (resumo.style.display === "block") {
    resumo.style.display = "none";
  } else {
    resumo.style.display = "block";
  }
}


/* =========================
   LIMPAR CAMPOS
========================= */

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("valorHora").value = "";
  document.getElementById("desconto").value = "";
  prioridadeAtual = "sem";

  document.querySelectorAll(".prioridade")
    .forEach(item => item.classList.remove("selecionado"));

  document.querySelector(".p-verde")
    .classList.add("selecionado");
}


/* =========================
   FECHAR AO CLICAR FORA E INICIAR
========================= */

document.getElementById("overlay").addEventListener("click", fecharFormulario);

document.getElementById("formulario").style.display = "none";
document.getElementById("overlay").style.display = "none";

renderizarTarefas();