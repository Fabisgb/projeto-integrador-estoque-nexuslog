FACULDADE GRAN (https://faculdade.grancursosonline.com.br/) /
Projeto Integrador: Full Stack - Sistema de Controle de Estoque

# 📦 NexusLog Suprimentos — Gestão Inteligente de Estoque & Fornecedores

Aplicação **Full Stack** desenvolvida para controle corporativo de inventário, gerenciamento de fornecedores, vinculação muitos-para-muitos entre produtos e fornecedores, controle de acesso e auditoria de movimentações de entrada e saída.

---

## 🚀 Funcionalidades Implementadas

- **Autenticação Corporativa:** Tela de login com validação de credenciais e painel de acesso rápido para testes.
- **Dashboard Analítico:** Indicadores em tempo real (produtos cadastrados, volume total em estoque, fornecedores ativos e alertas de estoque baixo < 5), gráfico de distribuição por categoria e exportação de inventário em planilha (.csv).
- **Gestão de Fornecedores:** Cadastro, listagem, busca, edição e exclusão com validação de campos obrigatórios, máscaras automáticas (CNPJ/telefone) e bloqueio de CNPJ duplicado.
- **Gestão de Produtos:** Cadastro, listagem, busca, edição e exclusão com categorias dinâmicas (incluindo opção personalizada "Outro"), controle de data de validade, upload de imagem e bloqueio de código de barras duplicado.
- **Associação Produto ↔ Fornecedor:** Relacionamento muitos-para-muitos permitindo vincular e desvincular múltiplos fornecedores por produto, com prevenção de associações duplicadas.
- **Movimentações & Auditoria:** Registro de entradas (compras/reposição) e saídas (vendas/baixas) com atualização automática de saldo, bloqueio de saldo negativo e log histórico completo (data/hora, documento/NF e responsável).

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React.js, HTML5, CSS3 (Responsivo), Fetch API
- **Backend:** Node.js, Express, CORS
- **Banco de Dados:** SQLite3

---

## ⚙️ Como Executar o Projeto Localmente

1. **Iniciar o Backend (Porta 3001):**
   Entre na pasta `backend`, instale as dependências (`npm install`) e inicie o servidor (`node app.js`).

2. **Iniciar o Frontend (Porta 3000):**
   Em outro terminal, entre na pasta `frontend`, instale as dependências (`npm install`) e inicie a aplicação (`npm start`).

3. **Credenciais de Acesso (Ambiente de Teste):**
   - **E-mail:** admin@nexuslog.com.br
   - **Senha:** nexus2026
