// Numero de WhatsApp da empresa.
// Ficticio por enquanto: trocar aqui pelo numero real da JP Obras quando tiver.
const numeroWhatsapp = "5511900000000";

const formOrcamento = document.getElementById("form-orcamento");
const botaoWhatsapp = document.getElementById("botao-whatsapp");

function abrirWhatsapp(mensagem) {
    const link = "https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(mensagem);
    window.open(link, "_blank");
}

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

if (botaoWhatsapp) {
    botaoWhatsapp.addEventListener("click", function (evento) {
        evento.preventDefault();
        abrirWhatsapp("Olá! Vim pelo site e gostaria de falar com a equipe JP Obras.");
    });
}
