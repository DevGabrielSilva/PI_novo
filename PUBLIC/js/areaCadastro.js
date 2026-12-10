const mensagem = document.getElementById("mensagem-cadastro");

function aviso(texto, erro) {
  mensagem.textContent = texto;
  mensagem.className = erro ? "erro" : "";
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

function opcoes(select, lista, id, texto) {
  select.innerHTML = lista.map((i) => `<option value="${i[id]}">${i[texto]}</option>`).join("");
}

async function carregarListas() {
  try {
    const [usuarios, prestadores, servicos] = await Promise.all([
      chamar("/usuario"),
      chamar("/prestador"),
      chamar("/servico"),
    ]);
    const jaPrestadores = prestadores.map((p) => p.id_usuario);
    opcoes(
      document.getElementById("selUsuario"),
      usuarios.filter((u) => !jaPrestadores.includes(u.id_usuario)),
      "id_usuario",
      "nome"
    );
    opcoes(document.getElementById("selPrestador"), prestadores, "id_prestador", "nome_profissional");
    opcoes(document.getElementById("selServico"), servicos, "id_servico", "nome");
    opcoes(document.getElementById("selServicoVaga"), servicos, "id_servico", "nome");
  } catch (erro) {
    aviso("Não foi possível carregar as listas. O servidor está rodando?", true);
  }
}

async function enviar(formulario, url, corpo, textoOk) {
  try {
    await chamar(url, "POST", corpo);
    formulario.reset();
    aviso(textoOk, false);
    await carregarListas();
  } catch (erro) {
    aviso(erro.message, true);
  }
}

document.getElementById("formPrestador").addEventListener("submit", (e) => {
  e.preventDefault();
  enviar(e.target, "/prestador", {
    id_usuario: document.getElementById("selUsuario").value,
    nome_profissional: document.getElementById("nome").value,
    descricao_profissional: document.getElementById("descricao").value,
    cidade: e.target.querySelector("#btnCidade").value,
  }, "Prestador cadastrado.");
});

document.getElementById("formPrestadorServico").addEventListener("submit", (e) => {
  e.preventDefault();
  enviar(e.target, "/prestadorServico", {
    id_prestador: document.getElementById("selPrestador").value,
    id_servico: document.getElementById("selServico").value,
  }, "Prestador vinculado ao serviço.");
});

document.getElementById("formServico").addEventListener("submit", (e) => {
  e.preventDefault();
  enviar(e.target, "/servico", {
    nome: e.target.querySelector("#btnNome").value,
    descricao: e.target.querySelector("#btnDescricao").value,
  }, "Serviço cadastrado.");
});

document.getElementById("formVaga").addEventListener("submit", (e) => {
  e.preventDefault();
  enviar(e.target, "/vaga", {
    id_servico: document.getElementById("selServicoVaga").value,
    titulo: e.target.querySelector("#btnTitulo").value,
    descricao: e.target.querySelector("#btnDescricao").value,
    cidade: e.target.querySelector("#btnCidade").value,
    data_publicacao: document.getElementById("btnData").value || undefined,
  }, "Vaga cadastrada. Ela já aparece no Dashboard e na página Vagas.");
});

document.getElementById("formUsuario").addEventListener("submit", (e) => {
  e.preventDefault();
  enviar(e.target, "/api/cadastrar", {
    nome: document.getElementById("nomeUsuario").value,
    email: document.getElementById("emailUsuario").value,
    senha: document.getElementById("senhaUsuario").value,
    telefone: document.getElementById("telefoneUsuario").value,
  }, "Usuário cadastrado. Ele já aparece no Dashboard.");
});

carregarListas();
