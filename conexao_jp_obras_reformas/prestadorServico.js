import express from 'express';
import conexao from './conexao.js'

const app = express();
const PORTA = 3000;

app.use(express.json())

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

app.get("/prestadorServico", async (req, res) => {
    try {
        const [linhas] = await conexao.query('select * from prestador_servico')
        res.json(linhas);
    } catch (error) {
        res.status(500).json({
            mensagem: "Erro ao buscar informações do banco de dados"
        })
    }
})

app.post("/prestadorServico", async (req, res) => {

    const { id_servico } = req.body

    try {
        const sql = 'insert into prestador (id_servico) values (?)'
        const [resultado] = await conexao.query(sql, [id_servico])

        res.status(200).json({
            mensagem: 'Usuário cadastrado com sucesso',
            prestador: {
                id: resultado.insertId,
                nome_profissional,
                descricao_profissional,
                cidade
            }
        })
    } catch (erro) {
        console.log(erro);
        res.status(500).json({
            mensagem: 'Erro ao inserir o serviço',
            erro: erro.message
        })
    }
})