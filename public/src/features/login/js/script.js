const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");
const textoMensagem = document.getElementById("mensagem");

if (formCadastro) {
    formCadastro.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;
        const telefone = document.getElementById("telefone").value;

        try {
            const resposta = await fetch("/api/cadastrar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome: nome, email: email, senha: senha, telefone: telefone })
            });

            const dados = await resposta.json();
            textoMensagem.textContent = dados.mensagem;
            if (resposta.ok) {
                textoMensagem.style.color = "green";
                formCadastro.reset();
            } else {
                textoMensagem.style.color = "red";
            }
        } catch (erro) {
            textoMensagem.textContent = "Não foi possível conectar ao servidor";
            textoMensagem.style.color = "red";
        }
    })
};

if (formLogin) {
  formLogin.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    try {
      const resposta = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, senha: senha })
      });

      const dados = await resposta.json();
      textoMensagem.textContent = dados.mensagem;

      if (resposta.ok) {
        textoMensagem.style.color = "green";
        sessionStorage.setItem("usuario", JSON.stringify(dados.usuario));
        // Redireciona para o dashboard após 1 segundo
        setTimeout(() => {
          window.location.href = "../../admin dashboard/page/admin-dashboard.html";
        }, 1000);
      } else {
        textoMensagem.style.color = "red";
      }
    } catch (erro) {
      console.error("Erro detalhado:", erro);
      textoMensagem.textContent = "Não foi possível conectar ao servidor";
      textoMensagem.style.color = "red";
    }
  });
}
