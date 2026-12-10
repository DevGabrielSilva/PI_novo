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
                <a type="button" href="https://api.whatsapp.com/send/?phone=5511900000000&text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+falar+com+a+equipe+JP+Obras.&type=phone_number&app_absent=0">Enviar proposta</a>
            </footer>
        </article>`);
    });
    contador.textContent = lista.querySelectorAll(".card-vaga").length;
  } catch (erro) {
    // sem servidor: ficam só as vagas de exemplo do HTML
  }
}

document.addEventListener("DOMContentLoaded", () => {
    // Elementos dos filtros
    const campoBusca = document.getElementById("buscar-vaga");
    const filtroServico = document.getElementById("servico");
    const filtroRegiao = document.getElementById("regiao");
    const botaoLimpar = document.getElementById("limpar-filtros");

    // Elementos da lista de vagas
    const listaVagas = document.querySelector(".lista-vagas");
    const numeroVagas = document.querySelector(".numero-vagas");

    // Transforma os cards em um array para permitir ordenação
    const cardsVagas = Array.from(
        document.querySelectorAll(".card-vaga")
    );

    /*
     * Remove acentos, espaços e letras maiúsculas.
     *
     * Exemplos:
     * "Construção e Alvenaria" vira "construcao e alvenaria"
     * "Santo Amaro" vira "santo amaro"
     */
    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/-/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    // Converte os valores dos selects para o texto encontrado nos cards
    const servicos = {
        construcao: "construcao e alvenaria",
        hidraulica: "hidraulica e drenagem",
        pintura: "pintura e acabamento",
        eletrica: "eletrica"
    };

    const regioes = {
        interlagos: "interlagos",
        "santo-amaro": "santo amaro",
        saude: "saude",
        jabaquara: "jabaquara"
    };

    function organizarVagas() {
        // Valores selecionados nos filtros
        const buscaDigitada = normalizarTexto(campoBusca.value);

        const servicoSelecionado =
            servicos[filtroServico.value] || "";

        const regiaoSelecionada =
            regioes[filtroRegiao.value] || "";

        // Filtra somente os cards que correspondem aos filtros
        const vagasEncontradas = cardsVagas.filter((card) => {
            const titulo = normalizarTexto(
                card.querySelector("h2")?.textContent || ""
            );

            const categoria = normalizarTexto(
                card.querySelector(".categoria")?.textContent || ""
            );

            const descricao = normalizarTexto(
                card.querySelector(".descricao")?.textContent || ""
            );

            const rodape = normalizarTexto(
                card.querySelector(".rodape-card")?.textContent || ""
            );

            const informacoes = normalizarTexto(
                card.querySelector(".informacoes-vaga")?.textContent || ""
            );

            // Junta o conteúdo pesquisável da vaga
            const conteudoCompleto = `
                ${titulo}
                ${categoria}
                ${descricao}
                ${rodape}
                ${informacoes}
            `;

            // Verifica a busca digitada
            const correspondeBusca =
                buscaDigitada === "" ||
                conteudoCompleto.includes(buscaDigitada);

            // Verifica o serviço
            const correspondeServico =
                servicoSelecionado === "" ||
                categoria === servicoSelecionado;

            // Verifica a cidade ou bairro
            const correspondeRegiao =
                regiaoSelecionada === "" ||
                informacoes.includes(regiaoSelecionada);

            return (
                correspondeBusca &&
                correspondeServico &&
                correspondeRegiao
            );
        });

        /*
         * Ordena pela data.
         * A vaga mais recente aparece primeiro.
         */
        vagasEncontradas.sort((cardA, cardB) => {
            const dataA = cardA
                .querySelector("time")
                ?.getAttribute("datetime");

            const dataB = cardB
                .querySelector("time")
                ?.getAttribute("datetime");

            const tempoA = dataA ? new Date(dataA).getTime() : 0;
            const tempoB = dataB ? new Date(dataB).getTime() : 0;

            return tempoB - tempoA;
        });

        // Limpa a lista para reorganizar os resultados
        listaVagas.innerHTML = "";

        // Coloca somente as vagas filtradas de volta na lista
        vagasEncontradas.forEach((card) => {
            listaVagas.appendChild(card);
        });

        // Atualiza o contador
        numeroVagas.textContent = vagasEncontradas.length;

        // Mostra uma mensagem se nenhuma vaga for encontrada
        if (vagasEncontradas.length === 0) {
            const mensagem = document.createElement("p");

            mensagem.classList.add("mensagem-sem-vagas");
            mensagem.textContent =
                "Nenhuma vaga foi encontrada com esses filtros.";

            listaVagas.appendChild(mensagem);
        }
    }

    // Filtra enquanto o usuário digita
    campoBusca.addEventListener("input", organizarVagas);

    // Filtra quando um serviço é selecionado
    filtroServico.addEventListener("change", organizarVagas);

    // Filtra quando uma região é selecionada
    filtroRegiao.addEventListener("change", organizarVagas);

    // Limpa todos os filtros
    botaoLimpar.addEventListener("click", () => {
        campoBusca.value = "";
        filtroServico.value = "";
        filtroRegiao.value = "";

        organizarVagas();

        campoBusca.focus();
    });

    // Organiza as vagas quando a página é carregada
    organizarVagas();
});


carregarVagas();
