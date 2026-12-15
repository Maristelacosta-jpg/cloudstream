<p align="center">
  *Um link potencialmente inseguro foi removido*
</p>

<h1 align="center">🎬 CloudStream</h1>

<p align="center">
  Plataforma de streaming construída com Node.js, Express e PostgreSQL.
</p>

<p align="center">
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
  *Um link potencialmente inseguro foi removido*
</p>

---

# 🚀 Sobre o Projeto

O CloudStream é uma plataforma de streaming desenvolvida para estudo e evolução de tecnologias modernas de backend.

O projeto implementa upload de vídeos, gerenciamento de usuários e integração com PostgreSQL, servindo como base para uma futura plataforma completa de streaming em nuvem.

---

# ✨ Funcionalidades

## ✅ Implementadas

- API REST com Express
- PostgreSQL integrado
- Cadastro de usuários
- Criptografia de senhas com bcrypt
- Upload de vídeos com Multer
- Armazenamento dos uploads
- Registro dos vídeos no banco de dados
- Variáveis de ambiente (.env)
- Git e GitHub configurados

## 🚧 Em desenvolvimento

- Login JWT
- Controle de acesso
- Catálogo de vídeos
- Player HTML5
- Streaming HLS
- Azure Blob Storage
- Dashboard administrativo
- Sistema de assinaturas

---

# 🛠 Tecnologias

## Backend

- Node.js
- Express
- PostgreSQL
- pg
- bcrypt
- multer
- dotenv

## Ferramentas

- Git
- GitHub
- VS Code
- PowerShell

---

# 📁 Estrutura do Projeto

```text
cloudstream/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── uploadRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── videoRoutes.js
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

# ⚙️ Instalação

Clone o projeto:

```bash
git clone https://github.com/Maristelacosta-jpg/cloudstream.git
```

Acesse a pasta backend:

```bash
cd cloudstream/backend
```

Instale as dependências:

```bash
npm install
```

---

# 🔐 Configuração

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

# 🗄 Banco de Dados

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

# ▶️ Executando o Backend

Iniciar API:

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

# 🌐 Executando o Frontend

Acesse a pasta:

```text
cloudstream/frontend
```

Abra:

```text
upload.html
```

ou execute:

```bash
start upload.html
```

A interface permitirá selecionar e enviar vídeos para a API.

---

# 📤 Upload de Vídeos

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

# 📡 Endpoints

## Usuários

```http
GET /api/users
```

## Vídeos

```http
GET /api/videos
```

## Upload

```http
POST /api/upload
```

---

# 🧪 Teste de Conexão

Executar:

```bash
node src/test-db.js
```

Resultado esperado:

```text
✅ Banco conectado!
```

---

# ✅ Roadmap

- [x] Express
- [x] PostgreSQL
- [x] GitHub
- [x] Upload de vídeos
- [x] Cadastro de usuários
- [x] Registro de vídeos
- [ ] Login JWT
- [ ] Catálogo de vídeos
- [ ] Reprodução de vídeos
- [ ] Streaming HLS
- [ ] Azure Storage
- [ ] Dashboard Admin
- [ ] Deploy na Nuvem

---

# 📈 Próximas Versões

### v1.1

- Login JWT
- Controle de acesso

### v1.2

- Catálogo de vídeos
- Listagem dinâmica

### v1.3

- Player HTML5

### v2.0

- Streaming HLS
- Azure Cloud
- CDN Global
- Sistema de assinaturas

---

# 👨‍💻 Autor

**Maris Costa**

Projeto desenvolvido para aprendizado, evolução técnica e construção de uma plataforma moderna de streaming baseada em Node.js, Express e PostgreSQL.

---

⭐ Se este projeto foi útil para você, deixe uma estrela no repositório.
