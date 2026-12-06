const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");
const textoMensagem = document.getElementById("mensagem");

if (formCadastro) {
    formCadastro.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;


        const resposta = await fetch("/api/cadastrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome: nome, email: email, senha: senha })
        });

        const dados = await resposta.json();
        textoMensagem.textContent = dados.mensagem;
        if (resposta.ok) {
            textoMensagem.style.color = "green";
            formCadastro.reset();
        } else {
            textoMensagem.style.color = "red";
        }
    })
};

if (formLogin) {
    formLogin.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        const resposta = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ email: email, senha: senha })
        });

        const dados = await resposta.json();
        textoMensagem.textContent = dados.mensagem;

        if (resposta.ok) {
            textoMensagem.style.color = "green";
        } else {
            textoMensagem.style.color = "red";
        }
    })
}