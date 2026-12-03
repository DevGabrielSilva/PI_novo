import express from 'express';
import conexao from './conexao.js'

const app = express();
const PORTA = 3000;

app.use(express.json())

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

app.get("/servico", async (req, res) => {
    try {


        const [linhas] = await conexao.query('select * from servico');

        res.json(linhas);
    } catch (erro) {

        res.status(500).json({
            mensagem: "Erro ao buscar informações no banco de dados"
        })
    }
})

app.post("/servico", async (req, res) => {
    const { nome, descricao } = req.body
    try {
        const sql = `Insert into servico (nome, descricao) values (?,?)`

        const [resultado] = await conexao.query(sql, [nome, descricao])

        res.status(201).json({
            mensagem: 'Serviço cadastrado com sucesso',
            servico: {
                id: resultado.insertId,
                nome,
                descricao
            }
        })
    } catch (erro) {
        console.log(erro)

        res.status(500).json({
            mensagem: "Erro ao inserir informações no banco de dados",
            erro: erro.mensagem
        })
    }
})

app.put("/servico/:id", async (req, res) => {
    const { id } = req.params
    const { nome, descricao } = req.body

    try {

        const sql = 'UPDATE servico SET nome = ?, descricao = ? WHERE id_servico = ?'
        const [atualizacao] = await conexao.query(sql, [nome, descricao, id])

        if (atualizacao.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Serviço inexistente'
            })
        }

        res.json({
            mensagem: 'Serviço atualizado'
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar'
        })
    }
})

app.delete('/servico/:id', async (req, res) => {
    const { id } = req.params

    try{
        const sql = 'delete from servico where id_servico = ?'
        const [exclusao] = await conexao.query(sql, [id])

        res.json({
            mensagem:'Serviço excluído com sucesso'
        })

        if(exclusao.affectedRows === 0){
            return res.status(404).json({
                mensagem:'Serviço inexistente'
            })
        }
    }catch (erro){
        res.status(500).json({
            mensagem: 'Não foi possível excluir o serviço'
        })
    }
})