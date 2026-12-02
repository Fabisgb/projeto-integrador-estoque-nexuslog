# 📦 NexusLog — Sistema de Controle de Estoque

Sistema fullstack desenvolvido para o **Projeto Integrador** do curso de **Ciência da Computação (Gran Faculdade)**, focado no gerenciamento integrado de produtos, fornecedores, associações entre itens e parceiros comerciais, movimentações de entrada/saída e controle de acesso de usuários.

---

## 🌐 Acesso Online (Aplicação em Nuvem)

A aplicação encontra-se 100% implantada em nuvem e pronta para uso imediato no navegador, sem necessidade de instalação local:

* **🖥️ Dashboard Web (Frontend — Vercel):** [https://projeto-integrador-estoque-nexuslog.vercel.app](https://projeto-integrador-estoque-nexuslog.vercel.app)  
  *Interface web responsiva desenvolvida em React.js contendo tela de autenticação (Login/Senha), painel de controle, cadastro de produtos, gestão de fornecedores, vinculação produto-fornecedor e histórico de movimentações de estoque.*

* **⚙️ API REST (Backend — Abasthan):** [https://diver-funny-peacock.abasthan.app](https://diver-funny-peacock.abasthan.app)  
  *Servidor Node.js + Express responsável pelas regras de negócio, validação de dados, controle de acesso e persistência das informações.*

---

## 🏗️ Arquitetura e Estrutura do Projeto

O repositório está organizado em uma arquitetura desacoplada (*Client-Server*), separando a camada de apresentação (Frontend) da camada de serviços e regras de negócio (Backend):

```text
projeto-integrador-estoque-nexuslog/
├── backend/                     # Servidor API REST (Node.js + Express)
│   ├── src/
│   │   ├── controllers/         # Lógica de negócio (Produtos, Fornecedores, Movimentações, Login)
│   │   ├── routes/              # Definição dos endpoints da API REST
│   │   └── models/              # Estrutura e manipulação dos dados
│   ├── app.js                   # Ponto de entrada e configuração do servidor Express
│   └── package.json             # Dependências e scripts do backend
│
├── frontend/                    # Aplicação Web Responsiva (React.js)
│   ├── public/                  # Arquivos estáticos e HTML base
│   ├── src/
│   │   ├── pages/               # Telas da aplicação (Login, Produtos, Fornecedores, Associacao, Movimentacoes)
│   │   ├── App.js               # Roteamento principal e layout do Dashboard
│   │   └── index.js             # Ponto de entrada da aplicação React
│   └── package.json             # Dependências e scripts do frontend
│
├── .gitignore                   # Arquivos e pastas ignorados pelo Git (node_modules, etc.)
└── README.md                    # Documentação geral do projeto
```

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3, Fetch API.
* **Backend:** Node.js, Express.js, CORS.
* **Infraestrutura e Deploy (Cloud):**
  * **Vercel:** Hospedagem contínua (CI/CD) do Frontend React.
  * **Abasthan:** Hospedagem do servidor Backend Node.js.
* **Testes e Versionamento:** Insomnia / Postman (validação de rotas REST), Git e GitHub.

---

## 🔌 Principais Endpoints da API REST

Base URL em produção: `https://diver-funny-peacock.abasthan.app`

| Recurso | Método | Endpoint | Descrição |
| :--- | :---: | :--- | :--- |
| **Status da API** | `GET` | `/` | Verifica se o servidor está online e operacional |
| **Autenticação** | `POST` | `/login` | Valida credenciais de acesso ao sistema |
| **Produtos** | `GET` | `/produtos` | Lista todos os produtos cadastrados no estoque |
| **Produtos** | `POST` | `/produtos` | Cadastra um novo produto |
| **Produtos** | `PUT` | `/produtos/:id` | Atualiza os dados de um produto existente |
| **Produtos** | `DELETE` | `/produtos/:id` | Remove um produto do cadastro |
| **Fornecedores** | `GET` | `/fornecedores` | Lista todos os fornecedores cadastrados |
| **Fornecedores** | `POST` | `/fornecedores` | Cadastra um novo fornecedor |
| **Fornecedores** | `PUT` | `/fornecedores/:id` | Atualiza os dados de um fornecedor |
| **Fornecedores** | `DELETE` | `/fornecedores/:id` | Remove um fornecedor |
| **Associações** | `GET` / `POST` | `/associacoes` | Lista ou vincula produtos aos seus respectivos fornecedores |
| **Movimentações** | `GET` / `POST` | `/movimentacoes` | Consulta o histórico ou registra entradas e saídas de estoque |

---

## 💻 Como Executar Localmente (Opcional)

Caso deseje baixar e executar o projeto em ambiente de desenvolvimento local:

### 1. Clonar o repositório
```bash
git clone https://github.com/Fabisgb/projeto-integrador-estoque-nexuslog.git
cd projeto-integrador-estoque-nexuslog
```

### 2. Executar o Frontend (React)
O frontend já está configurado para se comunicar diretamente com a API online no Abasthan:
```bash
cd frontend
npm install
npm start
```
A aplicação abrirá automaticamente no navegador em `http://localhost:3000`.

### 3. Executar o Backend (Node.js)
Caso queira rodar uma instância local do servidor API:
```bash
cd backend
npm install
npm start
```
O servidor iniciará localmente na porta `3001` (`http://localhost:3001`).

---

## 📋 Escopo Acadêmico (Projeto Integrador)

* **Fase 1:** Modelagem de dados, regras de negócio e prototipação do sistema de controle de estoque.
* **Fase 2:** Desenvolvimento Fullstack (Backend API REST + Frontend Dashboard), testes de integração e implantação em nuvem.
* **Fase 3:** Levantamento de requisitos na comunidade local, validação com empresa parceira e adequação da solução ao cenário real.

---

## 👩‍💻 Autoria

* **Aluna:** Fabiana Silva Guimarães
* **Curso:** Bacharelado em Ciência da Computação — Gran Faculdade