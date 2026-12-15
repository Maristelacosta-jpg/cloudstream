# 🚀 CloudStream

CloudStream é uma plataforma de streaming desenvolvida com Node.js, Express e PostgreSQL. O projeto tem como objetivo fornecer uma base sólida para uma aplicação de streaming moderna, incluindo autenticação de usuários, gerenciamento de conteúdo e futuramente upload e reprodução de vídeos.

## 📋 Funcionalidades atuais

- API REST com Express
- Integração com PostgreSQL
- Cadastro de usuários
- Criptografia de senhas com bcrypt
- Estrutura organizada em rotas
- Versionamento com Git e GitHub

## 🛠 Tecnologias utilizadas

### Backend

- Node.js
- Express
- PostgreSQL
- pg
- bcrypt
- dotenv

### Ferramentas

- Git
- GitHub
- PowerShell
- VS Code

## 📁 Estrutura do projeto

```text
cloudstream/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── userRoutes.js
│   │   │   └── videoRoutes.js
│   │   ├── db.js
│   │   ├── server.js
│   │   └── test-db.js
│   │
│   ├── .env
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   └── index.html
│
└── .gitignore
```

## ⚙️ Instalação

Clone o projeto:

```bash
git clone https://github.com/Maristelacosta-jpg/cloudstream.git
```

Entre na pasta:

```bash
cd cloudstream/backend
```

Instale as dependências:

```bash
npm install
```

## 🔐 Configuração do ambiente

Crie um arquivo `.env` na pasta `backend`:

```env
DB_USER=postgres
DB_HOST=localhost
DB_DATABASE=cloudstream
DB_PASSWORD=sua_senha
DB_PORT=5432
```

## 🗄 Banco de Dados

Crie o banco:

```sql
CREATE DATABASE cloudstream;
```

Tabela de usuários:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## ▶ Executando o projeto

Iniciar o servidor:

```bash
npm start
```

Servidor disponível em:

```text
http://localhost:3000
```

## 🧪 Testar conexão com PostgreSQL

```bash
node src/test-db.js
```

Resultado esperado:

```text
✅ Banco conectado!
```

## 🎯 Próximas funcionalidades

- Login com JWT
- Cadastro completo de usuários
- Upload de vídeos
- Catálogo de conteúdos
- Streaming HLS
- Integração com Azure Storage
- Sistema de assinatura
- Dashboard administrativo
- Streaming em nuvem

## 👨‍💻 Autor

Maris Costa

Projeto desenvolvido como estudo e evolução para uma plataforma completa de streaming em nuvem.
