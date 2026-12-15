# 🎬 CloudStream

Uma plataforma de streaming desenvolvida com Node.js, Express e PostgreSQL.

O CloudStream permite cadastro de usuários, upload de vídeos, armazenamento em banco de dados e serve como base para uma plataforma completa de streaming em nuvem.

---

## 🚀 Funcionalidades

### ✅ Implementadas

- API REST com Express
- Integração com PostgreSQL
- Cadastro e consulta de usuários
- Upload de arquivos com Multer
- Armazenamento de vídeos em disco
- Registro dos vídeos no banco de dados
- Configuração com variáveis de ambiente (.env)
- Versionamento com Git e GitHub

### 🔜 Em desenvolvimento

- Login com JWT
- Controle de acesso por usuário
- Catálogo de vídeos
- Player HTML5
- Streaming HLS
- Azure Blob Storage
- Dashboard administrativo
- Sistema de assinaturas

---

## 🛠 Tecnologias Utilizadas

### Backend

- Node.js
- Express
- PostgreSQL
- pg
- Multer
- bcrypt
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
│   │   ├── db.js
│   │   ├── server.js
│   │   └── test-db.js
│   │
│   ├── uploads/
│   ├── package.json
│   └── .env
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

Entre na pasta:

```bash
cd cloudstream/backend
```

Instale as dependências:

```bash
npm install
```

---

## 🔐 Configuração

Crie um arquivo `.env`:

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

## ▶️ Executando o Projeto

Iniciar servidor:

```bash
npm start
```

Servidor disponível em:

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

## 📤 Upload de Vídeos

Abra:

```text
frontend/upload.html
```

Selecione um arquivo e envie.

Exemplo de retorno:

```json
{
  "sucesso": true,
  "arquivo": "1797309247503-video.mp4"
}
```

---

## 📊 APIs Disponíveis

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

## 🎯 Roadmap

- [x] PostgreSQL
- [x] Upload de arquivos
- [x] GitHub
- [x] Cadastro de usuários
- [x] Registro de vídeos
- [ ] Login JWT
- [ ] Catálogo de vídeos
- [ ] Reprodução de vídeos
- [ ] Streaming HLS
- [ ] Azure Storage
- [ ] Deploy na nuvem

---

## 👨‍💻 Autor

**Maris Costa**

Projeto criado para estudos e desenvolvimento de uma plataforma moderna de streaming baseada em Node.js, PostgreSQL e tecnologias web.
