const express = require('express');
const connectDatabase = require('./dbConnect');
const Cadastro = require('./models/Cadastro');
const limiter = require('./config/ratelimit');

const app = express();
const PORT = 3000;

app.use(limiter);
app.use(express.json());

// mostra no terminal as requisicoes feitas
app.use((req, res, next) => {
    console.log(`${req.method} - ${req.originalUrl}`);
    next();
});

// rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API funcionando corretamente.',
    });
});

// listar todos os cadastros
app.get('/cadastro', async (req, res) => {
    try {
        const dados = await Cadastro.find();

        res.status(200).json(dados);
    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar cadastros.',
            detalhes: error.message,
        });
    }
});

// cadastrar novo registro
app.post('/cadastro', async (req, res) => {
    try {
        const novoCadastro = await Cadastro.create(req.body);

        res.status(201).json({
            mensagem: 'Cadastro criado com sucesso.',
            dados: novoCadastro,
        });
    } catch (error) {
        res.status(400).json({
            erro: 'Erro ao criar cadastro.',
            detalhes: error.message,
        });
    }
});

// atualizar cadastro pelo id
app.put('/cadastro/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const cadastroAtualizado = await Cadastro.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!cadastroAtualizado) {
            return res.status(404).json({
                erro: 'Cadastro nao encontrado.',
            });
        }

        res.status(200).json({
            mensagem: 'Atualizado com sucesso.',
            dados: cadastroAtualizado,
        });
    } catch (error) {
        res.status(400).json({
            erro: 'Erro ao atualizar.',
            detalhes: error.message,
        });
    }
});

// deletar cadastro pelo id
app.delete('/cadastro/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const cadastroDeletado = await Cadastro.findByIdAndDelete(id);

        if (!cadastroDeletado) {
            return res.status(404).json({
                erro: 'Cadastro nao encontrado.',
            });
        }

        res.status(200).json({
            mensagem: 'Deletado com sucesso.',
            dados: cadastroDeletado,
        });
    } catch (error) {
        res.status(400).json({
            erro: 'Erro ao deletar.',
            detalhes: error.message,
        });
    }
});

// iniciar servidor
async function startServer() {
    try {
        await connectDatabase();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
            console.log(`GET    http://localhost:${PORT}/cadastro`);
            console.log(`POST   http://localhost:${PORT}/cadastro`);
            console.log(`PUT    http://localhost:${PORT}/cadastro/:id`);
            console.log(`DELETE http://localhost:${PORT}/cadastro/:id`);
        });
    } catch (error) {
        console.log('Erro ao conectar no banco.');
        process.exit(1);
    }
}

startServer();