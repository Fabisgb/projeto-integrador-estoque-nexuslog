const express = require('express');
const cors = require('cors');
const fornecedorController = require('./controllers/fornecedorController');
const produtoController = require('./controllers/produtoController');
const associacaoController = require('./controllers/associacaoController');
const movimentacaoController = require('./controllers/movimentacaoController');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/', (req, res) => {
  res.send('API do Sistema de Controle de Estoque NexusLog rodando!');
});

// Rota de Autenticação Corporativa
app.post('/login', (req, res) => {
  const { email, senha } = req.body;
  if (email === 'admin@nexuslog.com.br' && senha === 'nexus2026') {
    return res.json({
      token: 'nexuslog-token-ativo',
      usuario: { nome: 'Administrador NexusLog', cargo: 'Gerente de Operações', email }
    });
  }
  return res.status(401).json({ erro: 'E-mail ou senha inválidos. Verifique os dados de acesso abaixo.' });
});

// Rotas de Fornecedores
app.post('/fornecedores', fornecedorController.criar);
app.get('/fornecedores', fornecedorController.listar);
app.put('/fornecedores/:id', fornecedorController.atualizar);
app.delete('/fornecedores/:id', fornecedorController.deletar);

// Rotas de Produtos
app.post('/produtos', produtoController.criar);
app.get('/produtos', produtoController.listar);
app.put('/produtos/:id', produtoController.atualizar);
app.delete('/produtos/:id', produtoController.deletar);

// Rotas de Associação Produto/Fornecedor
app.post('/associacoes', associacaoController.associar);
app.delete('/associacoes/:produto_id/:fornecedor_id', associacaoController.desassociar);
app.get('/produtos/:produto_id/fornecedores', associacaoController.listarFornecedoresPorProduto);
app.get('/fornecedores/:fornecedor_id/produtos', associacaoController.listarProdutosPorFornecedor);

// Rotas de Movimentação e Auditoria
app.post('/movimentacoes', movimentacaoController.registrar);
app.get('/movimentacoes', movimentacaoController.listar);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}/`);
});