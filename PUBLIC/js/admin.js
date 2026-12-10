const mensagem = document.getElementById("mensagem-painel");

function aviso(texto) {
  mensagem.textContent = texto || "";
}

function escapar(texto) { 
  const div = document.createElement("div");
  div.textContent = texto == null ? "" : texto;
  return div.innerHTML;
}

async function chamar(url, metodo) {
  const resposta = await fetch(url, { method: metodo || "GET" });
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.mensagem || "Erro na requisição");
  return dados;
}

async function excluir(rota, id, texto) {
  if (!confirm(texto)) return;
  try {
    await chamar(`/${rota}/${id}`, "DELETE");
    aviso("");
    carregar();
  } catch (erro) {
    aviso("Não foi possível excluir: o item pode estar em uso por outro cadastro.");
  }
}

window.excluirVaga = (id) => excluir("vaga", id, "Excluir esta vaga?");
window.excluirServico = (id) => excluir("servico", id, "Excluir este serviço?");
window.excluirPrestador = (id) => excluir("prestador", id, "Excluir este prestador?");

function botaoExcluir(funcao, id) {
  return `<td><button type="button" class="excluir" onclick="${funcao}(${id})">Excluir</button></td>`;
}

async function carregar() {
  try {
    const [vagas, servicos, prestadores, vinculos, usuarios] = await Promise.all([
      chamar("/vaga"),
      chamar("/servico"),
      chamar("/prestador"),
      chamar("/prestadorServico"),
      chamar("/usuario"),
    ]);

    const nomeServico = (id) => (servicos.find((s) => s.id_servico === id) || {}).nome || "";
    const nomePrestador = (id) => (prestadores.find((p) => p.id_prestador === id) || {}).nome_profissional || "";

    document.getElementById("lista-vagas").innerHTML = vagas
      .map(
        (v) => `<tr><td>${escapar(v.titulo)}</td><td>${escapar(nomeServico(v.id_servico))}</td><td>${escapar(v.cidade)}</td>
        <td>${escapar(String(v.data_publicacao || "").slice(0, 10))}</td>${botaoExcluir("excluirVaga", v.id_vaga)}</tr>`
      )
      .join("");

    document.getElementById("lista-servicos").innerHTML = servicos
      .map((s) => {
        const quem = vinculos.filter((x) => x.id_servico === s.id_servico).map((x) => nomePrestador(x.id_prestador));
        return `<tr><td>${escapar(s.nome)}</td><td>${escapar(s.descricao)}</td><td>${escapar(quem.join(", ") || "-")}</td>${botaoExcluir("excluirServico", s.id_servico)}</tr>`;
      })
      .join("");

    document.getElementById("lista-prestadores").innerHTML = prestadores
      .map((p) => {
        const quais = vinculos.filter((x) => x.id_prestador === p.id_prestador).map((x) => nomeServico(x.id_servico));
        return `<tr><td>${escapar(p.nome_profissional)}</td><td>${escapar(p.cidade)}</td><td>${escapar(p.descricao_profissional)}</td>
        <td>${escapar(quais.join(", ") || "-")}</td>${botaoExcluir("excluirPrestador", p.id_prestador)}</tr>`;
      })
      .join("");

    document.getElementById("lista-usuarios").innerHTML = usuarios
      .map(
        (u) => `<tr><td>${escapar(u.nome)}</td><td>${escapar(u.email)}</td><td>${escapar(u.telefone)}</td>
        <td>${escapar(String(u.data_cadastro || "").slice(0, 10))}</td></tr>`
      )
      .join("");
  } catch (erro) {
    aviso("Não foi possível carregar os dados. O servidor está rodando?");
  }
}

carregar();
