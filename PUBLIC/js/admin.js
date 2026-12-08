const mensagem = document.getElementById("mensagem-painel");
let servicos = [];
let vagas = [];

function aviso(texto) {
  mensagem.textContent = texto || "";
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto == null ? "" : texto;
  return div.innerHTML;
}

async function chamar(url, metodo, corpo) {
  const resposta = await fetch(url, {
    method: metodo || "GET",
    headers: { "Content-Type": "application/json" },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.mensagem || "Erro na requisição");
  return dados;
}

// Abas
document.querySelectorAll(".abas button").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".abas button").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    ["vagas", "servicos", "usuarios"].forEach((aba) => {
      document.getElementById("painel-" + aba).hidden = aba !== botao.dataset.aba;
    });
    aviso("");
  });
});

// Serviços
async function carregarServicos() {
  servicos = await chamar("/servico");
  document.getElementById("lista-servicos").innerHTML = servicos
    .map(
      (s) => `<tr><td>${escapar(s.nome)}</td><td>${escapar(s.descricao)}</td>
      <td><button type="button" onclick="editarServico(${s.id_servico})">Editar</button>
      <button type="button" class="excluir" onclick="excluirServico(${s.id_servico})">Excluir</button></td></tr>`
    )
    .join("");
  document.getElementById("vaga-servico").innerHTML = servicos
    .map((s) => `<option value="${s.id_servico}">${escapar(s.nome)}</option>`)
    .join("");
}

function limparServico() {
  document.getElementById("form-servico").reset();
  document.getElementById("servico-id").value = "";
}

window.editarServico = (id) => {
  const s = servicos.find((x) => x.id_servico === id);
  document.getElementById("servico-id").value = s.id_servico;
  document.getElementById("servico-nome").value = s.nome;
  document.getElementById("servico-descricao").value = s.descricao || "";
};

window.excluirServico = async (id) => {
  if (!confirm("Excluir este serviço?")) return;
  try {
    await chamar("/servico/" + id, "DELETE");
    aviso("");
    await carregarServicos();
    await carregarVagas();
  } catch (e) {
    aviso("Não foi possível excluir: o serviço pode estar em uso por uma vaga.");
  }
};

document.getElementById("form-servico").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("servico-id").value;
  const corpo = {
    nome: document.getElementById("servico-nome").value,
    descricao: document.getElementById("servico-descricao").value,
  };
  try {
    await chamar(id ? "/servico/" + id : "/servico", id ? "PUT" : "POST", corpo);
    aviso("");
    limparServico();
    await carregarServicos();
    await carregarVagas();
  } catch (erro) {
    aviso(erro.message);
  }
});
document.getElementById("cancelar-servico").addEventListener("click", limparServico);

// Vagas
async function carregarVagas() {
  vagas = await chamar("/vaga");
  document.getElementById("lista-vagas").innerHTML = vagas
    .map((v) => {
      const s = servicos.find((x) => x.id_servico === v.id_servico);
      return `<tr><td>${escapar(v.titulo)}</td><td>${escapar(s ? s.nome : "")}</td><td>${escapar(v.cidade)}</td>
      <td><button type="button" onclick="editarVaga(${v.id_vaga})">Editar</button>
      <button type="button" class="excluir" onclick="excluirVaga(${v.id_vaga})">Excluir</button></td></tr>`;
    })
    .join("");
}

function limparVaga() {
  document.getElementById("form-vaga").reset();
  document.getElementById("vaga-id").value = "";
}

window.editarVaga = (id) => {
  const v = vagas.find((x) => x.id_vaga === id);
  document.getElementById("vaga-id").value = v.id_vaga;
  document.getElementById("vaga-titulo").value = v.titulo;
  document.getElementById("vaga-servico").value = v.id_servico;
  document.getElementById("vaga-cidade").value = v.cidade || "";
  document.getElementById("vaga-descricao").value = v.descricao || "";
};

window.excluirVaga = async (id) => {
  if (!confirm("Excluir esta vaga?")) return;
  try {
    await chamar("/vaga/" + id, "DELETE");
    aviso("");
    await carregarVagas();
  } catch (e) {
    aviso(e.message);
  }
};

document.getElementById("form-vaga").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("vaga-id").value;
  const corpo = {
    id_servico: document.getElementById("vaga-servico").value,
    titulo: document.getElementById("vaga-titulo").value,
    descricao: document.getElementById("vaga-descricao").value,
    cidade: document.getElementById("vaga-cidade").value,
  };
  if (id) {
    const atual = vagas.find((x) => x.id_vaga === Number(id));
    corpo.data_publicacao = String(atual.data_publicacao).slice(0, 10);
  }
  try {
    await chamar(id ? "/vaga/" + id : "/vaga", id ? "PUT" : "POST", corpo);
    aviso("");
    limparVaga();
    await carregarVagas();
  } catch (erro) {
    aviso(erro.message);
  }
});
document.getElementById("cancelar-vaga").addEventListener("click", limparVaga);

// Usuários (somente listagem)
async function carregarUsuarios() {
  const usuarios = await chamar("/usuario");
  document.getElementById("lista-usuarios").innerHTML = usuarios
    .map(
      (u) => `<tr><td>${escapar(u.nome)}</td><td>${escapar(u.email)}</td><td>${escapar(u.telefone)}</td>
      <td>${escapar(String(u.data_cadastro || "").slice(0, 10))}</td></tr>`
    )
    .join("");
}

(async () => {
  try {
    await carregarServicos();
    await carregarVagas();
    await carregarUsuarios();
  } catch (erro) {
    aviso("Não foi possível carregar os dados. O servidor está rodando?");
  }
})();
