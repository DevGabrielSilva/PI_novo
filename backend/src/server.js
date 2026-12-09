import app from "./app.js";
import conexao from "./config/conexao.js";

const PORTA = process.env.PORTA || 3000;

try {
  await conexao.query("SELECT 1");

  console.log("Banco de dados conectado com sucesso");

  app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
  });
} catch (erro) {
  console.error("Não foi possível conectar ao MySQL:");
  console.error("Código:", erro.code);
  console.error("Mensagem:", erro.message);
}