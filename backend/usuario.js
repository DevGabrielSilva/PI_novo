import express from 'express';
import conexao from './conexao.js'
import path from 'path';
import { fileURLToPath } from 'url';
import vaga from './vaga.js';
import servico from './servico.js';
import prestador from './prestador.js';
import prestadorServico from './prestadorServico.js';

const app = express();
const PORTA = 3000;
const diretorioAtual = path.dirname(fileURLToPath(import.meta.url));
const diretorioPublic = path.resolve(diretorioAtual, '..', 'PUBLIC');

app.use(express.json())
app.use(express.static(diretorioPublic))
app.use(vaga)
app.use(servico)
app.use(prestador)
app.use(prestadorServico)

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
})

app.post("/api/cadastrar", async (req, res) => {
    const { nome, email, senha, telefone } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({
            mensagem: "Nome, e-mail e senha são obrigatórios"
        });
    }

    try {
        const sql = 'insert into usuario (nome, email, senha, telefone) values (?, ?, ?, ?)';
        const [resultado] = await conexao.query(sql, [nome, email, senha, telefone || null]);

        return res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso",
            usuario: {
                id: resultado.insertId,
                nome,
                email,
                telefone
            }
        });
    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                mensagem: "Este e-mail já está cadastrado"
            });
        }

        console.error(erro);
        return res.status(500).json({
            mensagem: "Erro ao cadastrar o usuário"
        });
    }
});

app.post("/api/login", async (req, res) => {
    const { email, senha} = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            mensagem: "E-mail e senha são obrigatórios"
        });
    }

    try {
        const sql = 'select id_usuario, nome, email from usuario where email = ? and senha = ?';
        const [linhas] = await conexao.query(sql, [email, senha]);

        if (linhas.length === 0) {
            return res.status(401).json({
                mensagem: "E-mail ou senha inválidos"
            });
        }

        return res.json({
            mensagem: "Login realizado com sucesso",
            usuario: linhas[0]
        });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: "Erro ao realizar login"
        });
    }
});

app.get("/usuario", async (req, res) => {
    try {

        const [linhas] = await conexao.query('select id_usuario, nome, email, telefone, data_cadastro from usuario');

        res.json(linhas);
    } catch (erro) {

        res.status(500).json({
            mensagem: "Erro ao buscar informações no banco de dados"
        })
    }
})

app.post("/usuario", async (req, res) => {

    const { nome, email, senha, telefone, data_cadastro } = req.body

    try {

        const SQL = 'insert into usuario (nome, email, senha, telefone) values (?,?,?,?)'
        const [resultado] = await conexao.query(SQL, [nome, email, senha, telefone])

        res.status(201).json({
            mensagem: 'Usuario cadastrado com sucesso',
            usuario: {
                id: resultado.insertId,
                nome,
                email,
                senha,
                telefone
            }
        })
    } catch (erro) {
        console.log(erro);

        res.status(500).json({
            mensagem: "Erro ao inserir informações no banco de dados",
            erro: erro.message
        });
    }
})

app.put('/usuario/:id', async (req, res) => {
    const { id } = req.params
    const { nome, email, senha, telefone } = req.body
    try {
        const sql = 'update usuario set nome = ?, email = ?, senha = ?, telefone = ? where id_usuario = ?'
        const [atualizacao] = await conexao.query(sql, [nome, email, senha, telefone, id])

        if (atualizacao.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Usuário inexistente'
            })
        }

        res.json({
            mensagem: 'Usuário atualizado'
        })
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar o usuário'
        })
    }
})

app.delete('/usuario/:id', async (req, res) => {
    const { id } = req.params
    try {
        const sql = 'delete from usuario where id_usuario = ?'
        const [exclusao] = await conexao.query(sql, [id])

        if (exclusao.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Usuário inexistente'
            });
        }

        return res.json({
            mensagem: "Usuário excluido com sucesso"
        });
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Não foi possível excluir o usuário'
        })
    }
})