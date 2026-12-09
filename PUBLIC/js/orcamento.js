// Numero de WhatsApp da empresa.
// Ficticio por enquanto: trocar aqui pelo numero real da JP Obras quando tiver.
const numeroWhatsapp = "5511900000000";

const formOrcamento = document.getElementById("form-orcamento");

function abrirWhatsapp(mensagem) {
    const link = "https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(mensagem);
    window.open(link, "_blank");
}

// formulario da pagina de orcamento: abre o WhatsApp com os dados preenchidos
if (formOrcamento) {
    formOrcamento.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const servico = document.getElementById("servico").value;
        const endereco = document.getElementById("endereco").value;
        const descricao = document.getElementById("descricao").value;
        const profissional = document.getElementById("profissional").value;

        let mensagem = "Olá! Gostaria de pedir um orçamento.\n";
        mensagem += "Serviço: " + servico + "\n";
        mensagem += "Endereço: " + endereco + "\n";
        mensagem += "Descrição: " + descricao + "\n";
        if (profissional) {
            mensagem += "Profissional de preferência: " + profissional + "\n";
        }

        abrirWhatsapp(mensagem);
    });
}

// botoes "Fazer Orçamento" e "Falar/Chamar no WhatsApp" de todas as paginas
const links = document.querySelectorAll("a");
links.forEach(function (link) {
    const texto = link.textContent.toLowerCase();

    if (link.classList.contains("btn-orcamento")) {
        link.addEventListener("click", function (evento) {
            evento.preventDefault();
            abrirWhatsapp("Olá! Gostaria de pedir um orçamento.");
        });
    } else if (texto.indexOf("whatsapp") !== -1) {
        link.addEventListener("click", function (evento) {
            evento.preventDefault();
            abrirWhatsapp("Olá! Vim pelo site e gostaria de falar com a equipe JP Obras.");
        });
    }
});
