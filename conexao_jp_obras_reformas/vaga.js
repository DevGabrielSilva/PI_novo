import express from 'express';
import conexao from './conexao.js'

const app = express();
const PORTA = 3000;

app.use(express.json())

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

app.get("/vaga", async (req, res) => {
    try {
        const [linhas] = await conexao.query('select * from vaga');
        res.json(linhas);
    } catch (erro) {

        res.status(500).json({
            mensagem: "Erro ao buscar vagas"
        })

    }
})

app.post("/vaga", async (req, res) => {

    const { id_servico, titulo, descricao, cidade, data_publicacao } = req.body

    try {
        const sql = 'insert into vaga (id_servico, titulo, descricao, cidade) values (?, ?, ?, ?)'
        const [resultado] = await conexao.query(sql, [id_servico, titulo, descricao, cidade])

        res.status(200).json({
            mensagem: "Opção de vaga inserida",
            vaga: {
                id: resultado.insertId,
                titulo,
                descricao,
                cidade
            }
        })
    } catch (erro) {
        console.log(erro);
        res.status(500).json({
            mensagem: 'Erro ao inserir a vaga',
            erro: erro.message
        })
    }
})

app.put('/vaga/:id', async (req, res) => {
    const { id } = req.params
    const { id_servico, titulo, descricao, cidade, data_publicacao } = req.body

    try {
        const sql = 'update vaga set id_servico = ?, titulo = ?, descricao = ?, cidade = ?, data_publicacao = ? where id_vaga = ?'
        const [atualizado] = await conexao.query(sql, [id_servico, titulo, descricao, cidade, data_publicacao, id])

        if (atualizado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Vaga inexistente'
            })
        }
        res.json({
            mensagem: 'Vaga atualizada'
        })

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar a vaga'
        })

    }
})

app.delete('/vaga/:id', async (req, res) => {
    const { id } = req.params
    try {
        const sql = 'delete from vaga where id_vaga = ?'
        const [exclusao] = await conexao.query(sql, [id])

        res.json({
            mensagem: 'Vaga excluida com sucesso'
        })

        if (exclusao.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Vaga inexistente'
            })
        }
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Não foi possível excluir a vaga'
        })
    }
})