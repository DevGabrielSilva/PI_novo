import { Router } from "express";
import conexao from "../config/conexao.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const [linhas] = await conexao.query(
      "SELECT * FROM servico"
    );

    return res.status(200).json(linhas);
  } catch (erro) {
    console.error("Erro completo do MySQL:", erro);

    return res.status(500).json({
      mensagem: "Erro ao buscar serviços",
      codigo: erro.code || "SEM_CODIGO",
      erro: erro.message || "SEM_MENSAGEM",
      sqlMessage: erro.sqlMessage || "SEM_MENSAGEM_SQL"
    });
  }
});

router.post("/", async (req, res) => {
  const { nome, descricao } = req.body;

  if (!nome || !descricao) {
    return res.status(400).json({
      mensagem: "Nome e descrição são obrigatórios"
    });
  }

  try {
    const sql = `
      INSERT INTO servico (nome, descricao)
      VALUES (?, ?)
    `;

    const [resultado] = await conexao.query(sql, [
      nome,
      descricao
    ]);

    return res.status(201).json({
      mensagem: "Serviço cadastrado com sucesso",
      servico: {
        id: resultado.insertId,
        nome,
        descricao
      }
    });
  } catch (erro) {
    console.error("Erro ao cadastrar serviço:", erro);

    return res.status(500).json({
      mensagem: "Erro ao cadastrar o serviço",
      codigo: erro.code,
      erro: erro.message
    });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, descricao } = req.body;

  if (!nome || !descricao) {
    return res.status(400).json({
      mensagem: "Nome e descrição são obrigatórios"
    });
  }

  try {
    const sql = `
      UPDATE servico
      SET nome = ?, descricao = ?
      WHERE id_servico = ?
    `;

    const [resultado] = await conexao.query(sql, [
      nome,
      descricao,
      id
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Serviço inexistente"
      });
    }

    return res.json({
      mensagem: "Serviço atualizado com sucesso"
    });
  } catch (erro) {
    console.error("Erro ao atualizar serviço:", erro);

    return res.status(500).json({
      mensagem: "Erro ao atualizar o serviço"
    });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const sql = `
      DELETE FROM servico
      WHERE id_servico = ?
    `;

    const [resultado] = await conexao.query(sql, [id]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Serviço inexistente"
      });
    }

    return res.json({
      mensagem: "Serviço excluído com sucesso"
    });
  } catch (erro) {
    console.error("Erro ao excluir serviço:", erro);

    return res.status(500).json({
      mensagem: "Erro ao excluir o serviço"
    });
  }
});

export default router;