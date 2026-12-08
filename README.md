# Projeto Integrador: JP Obras e Reformas

Site da JP Obras e Reformas (Projeto Integrador, Equipe Beta).

## Pastas

```
backend/    servidor Node/Express (usuario.js é o arquivo principal) e conexão com o MySQL
database/   script SQL para criar o banco
PUBLIC/   o site: todas as páginas .html, css/, js/, imagens/, icones/
docs/       documentos do projeto (ABNT, manual da marca)
```

## Como rodar

1. Ter o Node.js e o MySQL instalados e o MySQL ligado (usuário `root`, sem senha, como está em `backend/conexao.js`).
2. Criar o banco: `mysql -u root < database/jp_obras_reforma_banco_de_dados.sql`
   (ou abrir o arquivo no MySQL Workbench e executar).
3. Instalar e iniciar o servidor:
   ```
   cd backend
   npm install
   npm start
   ```
4. Abrir http://localhost:3000

O servidor entrega o site e a API (`/usuario`, `/servico`, `/prestador`, `/prestadorServico`, `/vaga`, `/api/cadastrar`, `/api/login`).

## Páginas

Todas as páginas ficam em `PUBLIC/`: index (início), about (sobre), careers (vagas), request (orçamento), portfolio (obras), login, cadastro, esqueceu-senha, areaCadastro (cadastros) e admin (dashboard).
