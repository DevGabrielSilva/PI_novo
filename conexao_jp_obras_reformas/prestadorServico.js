<<<<<<< HEAD
<<<<<<< HEAD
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
=======
=======
>>>>>>> e66cf4d0880fa2eb6ebad65fdc27943e04bae3e0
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
<<<<<<< HEAD

app.put('/prestadorServico/:id', async (req, res) => {
    const { id } = req.params
    const {id_prestador, id_servico} = req.body
    try {
        const sql = "update prestador_servico set id_prestador = ?, id_servico = ? where id_prestadorServico = ?"
        const [atualizacao] = await conexao.query(sql, [id_prestador, id_servico, id])

        if(atualizacao.affectedRows === 0){
            return res.status(404).json({
                mensagem: 'Vinculo inexistente'
            })
        }

        res.json({
            mensagem: 'Prestador vinculado ao serviço'
        })
    } catch (erro) {
        res.status(500).json({
            mensagem:'Erro ao atualizar o vinculo'
        })
        
    }

})

app.delete('/prestadorservico/:id', async (req, res) => {
    const {id} = req.params

    try {
        const sql = 'delete from prestador_servico where id_prestadorServico = ?'
        const [exclusao] = await conexao.query(sql, [id])

        res.json({
            mensagem: 'Vinculo excluido com sucesso'
        })

        if(exclusao.affectedRows === 0){
            return res.status(404).json({
                mensagem: 'Vinculo inexistente'
            })
        }
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Não foi possível excluir o vinculo'
        })
    }
})




>>>>>>> 94f1a27144872d9fd19eeb70eeee84205173192f
=======
>>>>>>> e66cf4d0880fa2eb6ebad65fdc27943e04bae3e0
