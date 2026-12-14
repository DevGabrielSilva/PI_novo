document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS DO HTML
    const campoBusca = document.getElementById("buscar-vaga");
    const filtroServico = document.getElementById("servico");
    const filtroRegiao = document.getElementById("regiao");
    const botaoLimpar = document.getElementById("limpar-filtros");

    const listaVagas = document.querySelector(".lista-vagas");
    const numeroVagas = document.querySelector(".numero-vagas");

    // ARMAZENA TODAS AS VAGAS
    let cardsVagas = Array.from(
        listaVagas.querySelectorAll(".card-vaga")
    );

    // PROTEGE OS DADOS INSERIDOS NO HTML
    function escapar(texto) {
        const div = document.createElement("div");
        div.textContent = texto == null ? "" : String(texto);
        return div.innerHTML;
    }

    // NORMALIZA TEXTOS
    function normalizarTexto(texto) {
        return String(texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/-/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    // SERVIÇOS DISPONÍVEIS
    const servicosFiltro = {
        construcao: "construcao e alvenaria",
        hidraulica: "hidraulica e drenagem",
        pintura: "pintura e acabamento",
        eletrica: "eletrica"
    };

    // REGIÕES DISPONÍVEIS
    const regioesFiltro = {
        interlagos: "interlagos",
        "santo-amaro": "santo amaro",
        saude: "saude",
        jabaquara: "jabaquara"
    };

    // FUNÇÃO RESPONSÁVEL PELOS FILTROS
    function organizarVagas() {

        const buscaDigitada = normalizarTexto(campoBusca.value);

        const servicoSelecionado =
            servicosFiltro[filtroServico.value] || "";

        const regiaoSelecionada =
            regioesFiltro[filtroRegiao.value] || "";

        // FILTRA TODAS AS VAGAS
        const vagasEncontradas = cardsVagas.filter((card) => {

            const titulo = normalizarTexto(
                card.querySelector("h2")?.textContent
            );

            const categoria = normalizarTexto(
                card.querySelector(".categoria")?.textContent
            );

            const descricao = normalizarTexto(
                card.querySelector(".descricao")?.textContent
            );

            const rodape = normalizarTexto(
                card.querySelector(".rodape-card")?.textContent
            );

            const informacoes = normalizarTexto(
                card.querySelector(".informacoes-vaga")?.textContent
            );

            const conteudoCompleto = `
                ${titulo}
                ${categoria}
                ${descricao}
                ${rodape}
                ${informacoes}
            `;

            const correspondeBusca =
                buscaDigitada === "" ||
                conteudoCompleto.includes(buscaDigitada);

            const correspondeServico =
                servicoSelecionado === "" ||
                categoria === servicoSelecionado;

            const correspondeRegiao =
                regiaoSelecionada === "" ||
                informacoes.includes(regiaoSelecionada);

            return (
                correspondeBusca &&
                correspondeServico &&
                correspondeRegiao
            );
        });

        // ORDENA PELA DATA MAIS RECENTE
        vagasEncontradas.sort((cardA, cardB) => {

            const dataA = cardA
                .querySelector("time")
                ?.getAttribute("datetime");

            const dataB = cardB
                .querySelector("time")
                ?.getAttribute("datetime");

            const tempoA = dataA
                ? new Date(dataA).getTime() || 0
                : 0;

            const tempoB = dataB
                ? new Date(dataB).getTime() || 0
                : 0;

            return tempoB - tempoA;
        });

        // LIMPA APENAS A EXIBIÇÃO
        listaVagas.innerHTML = "";

        // EXIBE AS VAGAS FILTRADAS
        vagasEncontradas.forEach((card) => {
            listaVagas.appendChild(card);
        });

        // ATUALIZA O CONTADOR
        numeroVagas.textContent = vagasEncontradas.length;

        // MENSAGEM QUANDO NÃO EXISTEM RESULTADOS
        if (vagasEncontradas.length === 0) {

            const mensagem = document.createElement("p");

            mensagem.classList.add("mensagem-sem-vagas");

            mensagem.textContent =
                "Nenhuma vaga foi encontrada com esses filtros.";

            listaVagas.appendChild(mensagem);
        }
    }

    // CARREGA AS VAGAS DO BANCO DE DADOS
    async function carregarVagas() {

        try {

            const [respostaVagas, respostaServicos] =
                await Promise.all([
                    fetch("/vaga"),
                    fetch("/servico")
                ]);

            // VERIFICA SE AS REQUISIÇÕES FUNCIONARAM
            if (!respostaVagas.ok || !respostaServicos.ok) {
                throw new Error("Erro ao buscar dados da API");
            }

            const vagas = await respostaVagas.json();
            const servicos = await respostaServicos.json();

            if (!Array.isArray(vagas)) {
                throw new Error("Formato inválido das vagas");
            }

            if (!Array.isArray(servicos)) {
                throw new Error("Formato inválido dos serviços");
            }

            // PERCORRE AS VAGAS DO BANCO
            vagas.forEach((vaga) => {

                // LOCALIZA O SERVIÇO DA VAGA
                const servicoEncontrado = servicos.find(
                    (servico) =>
                        String(servico.id_servico) ===
                        String(vaga.id_servico)
                );

                const nomeServico =
                    servicoEncontrado?.nome || "";

                // FORMATA A DATA
                const data = new Date(vaga.data_publicacao);

                const dataValida = !isNaN(data.getTime());

                const dataTexto = dataValida
                    ? data.toLocaleDateString("pt-BR", {
                        timeZone: "America/Sao_Paulo"
                    })
                    : "Não informada";

                const dataIso = dataValida
                    ? data.toISOString().slice(0, 10)
                    : "";

                // CRIA O CARD
                const card = document.createElement("article");

                card.classList.add("card-vaga");

                card.innerHTML = `
                    <div class="topo-card">

                        <span class="status">
                            Orçamento aprovado
                        </span>

                        <time datetime="${dataIso}">
                            Publicada em ${dataTexto}
                        </time>

                    </div>

                    <h2>${escapar(vaga.titulo)}</h2>

                    <div class="informacoes-vaga">

                        <span class="categoria">
                            ${escapar(nomeServico)}
                        </span>

                        <span>
                            ${escapar(vaga.cidade)}
                        </span>

                    </div>

                    <p class="descricao">
                        ${escapar(vaga.descricao)}
                    </p>

                    <footer class="rodape-card">

                        <span></span>

                        <a href="https://api.whatsapp.com/send/?phone=5511900000000&text=Ol%C3%A1%21+Vim+pelo+site+e+gostaria+de+falar+com+a+equipe+JP+Obras.&type=phone_number&app_absent=0">
                            Enviar proposta
                        </a>

                    </footer>
                `;

                // ADICIONA AO ARRAY PRINCIPAL
                cardsVagas.push(card);
            });

            // ATUALIZA OS FILTROS APÓS CARREGAR O BANCO
            organizarVagas();

        } catch (erro) {

            console.error(
                "Erro ao carregar vagas:",
                erro
            );

            // MANTÉM AS VAGAS ESTÁTICAS
            organizarVagas();
        }
    }

    // EVENTOS DOS FILTROS

    campoBusca.addEventListener("input", organizarVagas);

    filtroServico.addEventListener("change", organizarVagas);

    filtroRegiao.addEventListener("change", organizarVagas);

    // BOTÃO LIMPAR
    botaoLimpar.addEventListener("click", () => {

        campoBusca.value = "";
        filtroServico.value = "";
        filtroRegiao.value = "";

        organizarVagas();

        campoBusca.focus();
    });

    // EXIBE AS VAGAS INICIAIS
    organizarVagas();

    // CARREGA AS VAGAS DO BANCO
    carregarVagas();

});