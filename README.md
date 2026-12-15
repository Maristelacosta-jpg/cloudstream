# 🎬 CloudStream

<p align="center">
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
</p>

Uma plataforma de streaming construída com **Node.js**, **Express** e **PostgreSQL**, capaz de realizar upload de vídeos, gerenciamento de usuários e armazenamento de conteúdo para futura reprodução em streaming.

---

## 🚀 Objetivo

O CloudStream nasceu com o objetivo de estudar e construir uma plataforma moderna de streaming de vídeos utilizando tecnologias web atuais.

O projeto evoluirá para incluir:

- Autenticação JWT
- Catálogo de vídeos
- Reprodução online
- Streaming HLS
- Armazenamento em nuvem
- Painel administrativo
- Sistema de assinatura

---

## ✨ Funcionalidades

### ✅ Concluído

- API REST com Express
- Integração com PostgreSQL
- Cadastro de usuários
- Upload de vídeos
- Salvamento de metadados no banco
- Variáveis de ambiente (.env)
- Controle de versões com Git
- Hospedagem do código no GitHub

### 🚧 Em Desenvolvimento

- Login de usuários
- JWT Authentication
- Catálogo de vídeos
- Player HTML5
- Streaming HLS
- Azure Storage
- Dashboard administrativo

---

## 🛠 Tecnologias

### Backend

- Node.js
- Express
- PostgreSQL
- pg
- bcrypt
- multer
- dotenv

### Ferramentas

- Git
- GitHub
- VS Code
- PowerShell

---

## 📁 Estrutura do Projeto

```text
cloudstream/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── userRoutes.js
│   │   │   ├── videoRoutes.js
│   │   │   └── uploadRoutes.js
│   │   │
│   │   ├── db.js
│   │   ├── server.js
│   │   └── test-db.js
│   │
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── index.html
│   └── upload.html
│
├── .gitignore
└── README.md
```

---

## ⚙️ Instalação

Clone o projeto:

```bash
git clone https://github.com/Maristelacosta-jpg/cloudstream.git
```

Entre no backend:

```bash
cd cloudstream/backend
```

Instale as dependências:

```bash
npm install
```

---

## 🔐 Configuração

Crie o arquivo:

```text
backend/.env
```

Conteúdo:

```env
DB_USER=postgres
DB_HOST=localhost
DB_DATABASE=cloudstream
DB_PASSWORD=sua_senha
DB_PORT=5432
```

---

## 🗄 Banco de Dados

Criar banco:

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

Tabela de vídeos:

```sql
CREATE TABLE videos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    arquivo VARCHAR(500) NOT NULL,
    caminho VARCHAR(500) NOT NULL,
    tamanho BIGINT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ▶️ Executando o Backend

Iniciar servidor:

```bash
npm start
```

Servidor:

```text
http://localhost:3000
```

Resposta esperada:

```json
{
  "status": "online",
  "projeto": "CloudStream",
  "versao": "1.0.0"
}
```

---

## 🌐 Executando o Frontend

Abra a pasta:

```text
frontend/
```

Execute:

```text
upload.html
```

ou

```bash
start upload.html
```

Página disponível:

```text
🎬 CloudStream Upload
```

---

## 📤 Upload de Vídeos

Fluxo atual:

```text
Frontend
    ↓
Upload HTML
    ↓
Express
    ↓
Multer
    ↓
uploads/
    ↓
PostgreSQL
```

Resposta:

```json
{
  "sucesso": true,
  "arquivo": "video.mp4"
}
```

---

## 📡 Endpoints

### Usuários

```http
GET /api/users
```

### Vídeos

```http
GET /api/videos
```

### Upload

```http
POST /api/upload
```

---

## ✅ Roadmap

- [x] PostgreSQL
- [x] Integração Node.js
- [x] Upload de arquivos
- [x] Persistência em banco
- [x] GitHub
- [ ] Cadastro completo
- [ ] Login JWT
- [ ] Catálogo de vídeos
- [ ] Reprodução online
- [ ] Streaming HLS
- [ ] Azure Blob Storage
- [ ] Dashboard Admin
- [ ] Deploy em produção

---

## 📈 Próximas Versões

### v1.1

- Login JWT
- Controle de acesso

### v1.2

- Catálogo de vídeos

### v1.3

- Player de reprodução

### v2.0

- Streaming HLS
- Azure Cloud
- CDN
- Sistema de assinatura

---

## 👨‍💻 Autor

**Maris Costa**

Desenvolvendo o CloudStream para aprendizado, evolução técnica e construção de uma plataforma moderna de streaming baseada em Node.js, Express e PostgreSQL.

---

⭐ Se este projeto for útil para você, considere deixar uma estrela no repositório.
