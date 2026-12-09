import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import usuarioRoutes from "./routes/usuarios.routes.js";
import prestadorRoutes from "./routes/prestador.routes.js";
import servicoRoutes from "./routes/servicos.routes.js";
import vagaRoutes from "./routes/vagas.routes.js";
import prestadorServicoRoutes from "./routes/prestadorServico.routes.js";

const app = express();

const diretorioAtual = path.dirname(fileURLToPath(import.meta.url));
const diretorioPublic = path.resolve(diretorioAtual, "..", "..", "PUBLIC");

app.use(express.json());
app.use(express.static(diretorioPublic));

app.get("/api", (req, res) => {
  return res.json({
    mensagem: "API do JP Obras funcionando"
  });
});

// Rotas da API (prefixo /api)
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/prestadores", prestadorRoutes);
app.use("/api/servicos", servicoRoutes);
app.use("/api/vagas", vagaRoutes);
app.use("/api/prestadores-servicos", prestadorServicoRoutes);

// Rotas que o front (PUBLIC) chama, ligadas aos mesmos routers do back
// cadastro e login
app.post("/api/cadastrar", usuarioRoutes);
app.post("/api/login", (req, res, next) => {
  req.url = "/";
  usuarioRoutes(req, res, next);
});
app.use("/usuario", usuarioRoutes);
app.use("/prestador", prestadorRoutes);
app.use("/servico", servicoRoutes);

// vaga e prestadorServico: o GET desses routers esta em "/vaga" e "/prestadorServico"
app.get("/vaga", (req, res, next) => {
  req.url = "/vaga";
  vagaRoutes(req, res, next);
});
app.use("/vaga", vagaRoutes);
app.get("/prestadorServico", (req, res, next) => {
  req.url = "/prestadorServico";
  prestadorServicoRoutes(req, res, next);
});
app.use("/prestadorServico", prestadorServicoRoutes);

app.use((req, res) => {
  return res.status(404).json({
    mensagem: "Rota não encontrada",
    metodo: req.method,
    caminho: req.originalUrl
  });
});

export default app;