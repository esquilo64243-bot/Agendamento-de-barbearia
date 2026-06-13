const selectServico = document.getElementById("selectServico");
const btnAdicionarServico = document.getElementById("btnAdicionarServico");
const listaServicosSelecionados = document.getElementById(
  "listaServicosSelecionados",
);

const nomeCliente = document.getElementById("nomeCliente");
const telefoneCliente = document.getElementById("telefoneCliente");
const barbeiroSelecionado = document.getElementById("barbeiroSelecionado");
const dataAgendamento = document.getElementById("dataAgendamento");
const horarioAgendamento = document.getElementById("horarioAgendamento");

const resumoCliente = document.getElementById("resumoCliente");
const resumoTelefone = document.getElementById("resumoTelefone");
const resumoBarbeiro = document.getElementById("resumoBarbeiro");
const resumoDataHorario = document.getElementById("resumoDataHorario");
const resumoListaServicos = document.getElementById("resumoListaServicos");
const resumoTotal = document.getElementById("resumoTotal");

let servicosSelecionados = [];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarData(data) {
  if (!data) return "Não selecionado";

  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function calcularTotal() {
  return servicosSelecionados.reduce((soma, servico) => {
    return soma + servico.preco;
  }, 0);
}

telefoneCliente.addEventListener("input", () => {
  telefoneCliente.value = formatarTelefone(telefoneCliente.value);
  atualizarResumo();
});

function atualizarResumo() {
  resumoCliente.textContent = nomeCliente.value || "Seu nome aqui";
  resumoTelefone.textContent = telefoneCliente.value || "Não informado";
  resumoBarbeiro.textContent = barbeiroSelecionado.value || "Não selecionado";

  if (dataAgendamento.value && horarioAgendamento.value) {
    resumoDataHorario.textContent = `${formatarData(dataAgendamento.value)} às ${horarioAgendamento.value}`;
  } else {
    resumoDataHorario.textContent = "Não selecionado";
  }

  if (servicosSelecionados.length === 0) {
    resumoListaServicos.innerHTML = "<p>Nenhum serviço selecionado</p>";
  } else {
    resumoListaServicos.innerHTML = "";

    servicosSelecionados.forEach((servico) => {
      resumoListaServicos.innerHTML += `
        <div class="item-resumo-servico">
          <span>${servico.nome}</span>
          <strong>${formatarMoeda(servico.preco)}</strong>
        </div>
      `;
    });
  }

  resumoTotal.textContent = formatarMoeda(calcularTotal());
}

function atualizarListaServicos() {
  listaServicosSelecionados.innerHTML = "";

  if (servicosSelecionados.length === 0) {
    listaServicosSelecionados.innerHTML = `
      <p class="lista-vazia">Nenhum serviço selecionado ainda.</p>
    `;

    atualizarResumo();
    return;
  }

  servicosSelecionados.forEach((servico, index) => {
    const item = document.createElement("div");
    item.classList.add("servico-selecionado");

    item.innerHTML = `
      <div>
        <span>${servico.nome}</span>
        <small>${formatarMoeda(servico.preco)}</small>
      </div>

      <button 
        type="button" 
        class="btn-remover-servico" 
        onclick="removerServico(${index})"
      >
        ×
      </button>
    `;

    listaServicosSelecionados.appendChild(item);
  });

  atualizarResumo();
}

function adicionarServico() {
  const valorSelecionado = selectServico.value;

  if (valorSelecionado === "") {
    alert("Selecione um serviço primeiro.");
    return;
  }

  const [nome, preco] = valorSelecionado.split("|");

  const servicoJaExiste = servicosSelecionados.some((servico) => {
    return servico.nome === nome;
  });

  if (servicoJaExiste) {
    alert("Esse serviço já foi adicionado.");
    return;
  }

  servicosSelecionados.push({
    nome,
    preco: Number(preco),
  });

  selectServico.value = "";
  atualizarListaServicos();
}

function removerServico(index) {
  servicosSelecionados.splice(index, 1);
  atualizarListaServicos();
}

btnAdicionarServico.addEventListener("click", adicionarServico);

nomeCliente.addEventListener("input", atualizarResumo);
barbeiroSelecionado.addEventListener("change", atualizarResumo);
dataAgendamento.addEventListener("change", atualizarResumo);
horarioAgendamento.addEventListener("change", atualizarResumo);

atualizarListaServicos();

function formatarTelefone(valor) {
  valor = valor.replace(/\D/g, "");

  valor = valor.substring(0, 11);

  if (valor.length <= 2) {
    return valor;
  }

  if (valor.length <= 3) {
    return `(${valor.substring(0, 2)}) ${valor.substring(2)}`;
  }

  if (valor.length <= 7) {
    return `(${valor.substring(0, 2)}) ${valor.substring(2, 3)} ${valor.substring(3)}`;
  }

  return `(${valor.substring(0, 2)}) ${valor.substring(2, 3)} ${valor.substring(3, 7)}-${valor.substring(7, 11)}`;
}

const btnConfirmarAgendamento = document.getElementById(
  "btnConfirmarAgendamento",
);
const modalAgendamento = document.getElementById("modalAgendamento");
const btnFecharModal = document.getElementById("btnFecharModal");
const btnOkModal = document.getElementById("btnOkModal");

const modalData = document.getElementById("modalData");
const modalHora = document.getElementById("modalHora");
const modalBarbeiro = document.getElementById("modalBarbeiro");
const modalServicos = document.getElementById("modalServicos");
const modalValor = document.getElementById("modalValor");

function abrirModalAgendamento() {
  if (!nomeCliente.value.trim()) {
    alert("Preencha seu nome.");
    return;
  }

  if (!telefoneCliente.value.trim()) {
    alert("Preencha seu WhatsApp.");
    return;
  }

  if (servicosSelecionados.length === 0) {
    alert("Adicione pelo menos um serviço.");
    return;
  }

  if (!barbeiroSelecionado.value) {
    alert("Selecione um barbeiro.");
    return;
  }

  if (!dataAgendamento.value) {
    alert("Selecione uma data.");
    return;
  }

  if (!horarioAgendamento.value) {
    alert("Selecione um horário.");
    return;
  }

  modalData.textContent = formatarData(dataAgendamento.value);
  modalHora.textContent = horarioAgendamento.value;
  modalBarbeiro.textContent = barbeiroSelecionado.value;
  modalServicos.textContent = servicosSelecionados
    .map((servico) => servico.nome)
    .join(" + ");
  modalValor.textContent = formatarMoeda(calcularTotal());

  modalAgendamento.classList.add("ativo");
}

function fecharModalAgendamento() {
  modalAgendamento.classList.remove("ativo");
}

btnConfirmarAgendamento.addEventListener("click", abrirModalAgendamento);
btnFecharModal.addEventListener("click", fecharModalAgendamento);
btnOkModal.addEventListener("click", fecharModalAgendamento);

modalAgendamento.addEventListener("click", (evento) => {
  if (evento.target === modalAgendamento) {
    fecharModalAgendamento();
  }
});
