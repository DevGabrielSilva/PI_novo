import { Router } from "express";
import conexao from "../config/conexao.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const [linhas] = await conexao.query(
      "SELECT * FROM prestador"
    );

    return res.json(linhas);
  } catch (erro) {
    console.error("Erro ao buscar prestadores:", erro);

    return res.status(500).json({
      mensagem: "Erro ao buscar prestadores",
      codigo: erro.code,
      erro: erro.message
    });
  }
});

router.post("/", async (req, res) => {
  const {
    id_usuario,
    nome_profissional,
    descricao_profissional,
    cidade
  } = req.body;

  if (
    !id_usuario ||
    !nome_profissional ||
    !descricao_profissional ||
    !cidade
  ) {
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatórios"
    });
  }

  try {
    const sql = `
      INSERT INTO prestador
      (id_usuario, nome_profissional, descricao_profissional, cidade)
      VALUES (?, ?, ?, ?)
    `;

    const [resultado] = await conexao.query(sql, [
      id_usuario,
      nome_profissional,
      descricao_profissional,
      cidade
    ]);

    return res.status(201).json({
      mensagem: "Prestador cadastrado com sucesso",
      prestador: {
        id: resultado.insertId,
        id_usuario,
        nome_profissional,
        descricao_profissional,
        cidade
      }
    });
  } catch (erro) {
    console.error("Erro ao cadastrar prestador:", erro);

    return res.status(500).json({
      mensagem: "Erro ao cadastrar prestador"
    });
  }
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;

  const {
    id_usuario,
    nome_profissional,
    descricao_profissional,
    cidade
  } = req.body;

  try {
    const sql = `
      UPDATE prestador
      SET
        id_usuario = ?,
        nome_profissional = ?,
        descricao_profissional = ?,
        cidade = ?
      WHERE id_prestador = ?
    `;

    const [resultado] = await conexao.query(sql, [
      id_usuario,
      nome_profissional,
      descricao_profissional,
      cidade,
      id
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Prestador inexistente"
      });
    }

    return res.json({
      mensagem: "Prestador atualizado"
    });
  } catch (erro) {
    console.error("Erro ao atualizar prestador:", erro);

    return res.status(500).json({
      mensagem: "Erro ao atualizar prestador"
    });
  }
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const sql = `
      DELETE FROM prestador
      WHERE id_prestador = ?
    `;

    const [resultado] = await conexao.query(sql, [id]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Prestador inexistente"
      });
    }

    return res.json({
      mensagem: "Prestador excluído com sucesso"
    });
  } catch (erro) {
    console.error("Erro ao excluir prestador:", erro);

    return res.status(500).json({
      mensagem: "Não foi possível excluir o prestador"
    });
  }
});

export default router;