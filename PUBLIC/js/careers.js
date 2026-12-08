// Mostra no fim da lista as vagas cadastradas na área de cadastro (banco de dados).
const lista = document.querySelector(".lista-vagas");
const contador = document.querySelector(".numero-vagas");

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto == null ? "" : texto;
  return div.innerHTML;
}

async function carregarVagas() {
  try {
    const [vagas, servicos] = await Promise.all([
      fetch("/vaga").then((r) => r.json()),
      fetch("/servico").then((r) => r.json()),
    ]);
    if (!Array.isArray(vagas)) return;

    vagas.forEach((v) => {
      const servico = (servicos.find((s) => s.id_servico === v.id_servico) || {}).nome || "";
      const data = new Date(v.data_publicacao);
      const dataTexto = data.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
      const dataIso = data.toISOString().slice(0, 10);
      lista.insertAdjacentHTML("beforeend", `
        <article class="card-vaga">
            <div class="topo-card">
                <span class="status">Orçamento aprovado</span>
                <time datetime="${dataIso}">Publicada em ${dataTexto}</time>
            </div>
            <h2>${escapar(v.titulo)}</h2>
            <div class="informacoes-vaga">
                <span class="categoria">${escapar(servico)}</span>
                <span>${escapar(v.cidade)}</span>
            </div>
            <p class="descricao">${escapar(v.descricao)}</p>
            <footer class="rodape-card">
                <span></span>
                <a type="button" href="#">Enviar proposta</a>
            </footer>
        </article>`);
    });
    contador.textContent = lista.querySelectorAll(".card-vaga").length;
  } catch (erro) {
    // sem servidor: ficam só as vagas de exemplo do HTML
  }
}

carregarVagas();
