# Task Manager (Kanban)

Aplicação **Task Manager** com:
- **Backend**: Java 17 + Spring Boot (API REST)
- **Frontend**: Angular (versão recente)
- **Banco**: PostgreSQL
- **Swagger/OpenAPI**: habilitado no backend

---

## Estrutura do repositório (referência)

```
.
├─ backend/
│  ├─ src/main/java/com/globalparts/taskmanager
│  ├─ src/main/resources
│  ├─ Dockerfile
│  └─ pom.xml
├─ frontend/
│  ├─ src/
│  ├─ Dockerfile
│  └─ package.json
├─ docker-compose.yml
├─ .env
└─ README.md
```

---

## Pré-requisitos

### Para rodar com Docker
- Docker Desktop (com `docker compose`)

### Para rodar local (sem Docker)
- Java 17
- Maven (ou `mvnw`)
- Node.js 18+ (recomendado 20)
- Angular CLI (opcional — pode usar `npx`)

---

## Variáveis de ambiente (`.env`)

Crie um arquivo **`.env`** na raiz do projeto (mesmo nível do `docker-compose.yml`).

Exemplo:

```env
# Postgres
POSTGRES_DB=taskdb
POSTGRES_USER=postgres
POSTGRES_PASSWORD=admin

# Spring Boot (IMPORTANTE: dentro do Docker use postgres:5432)
SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/taskdb
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=admin

SPRING_JPA_HIBERNATE_DDL_AUTO=update
```

> **Atenção (Docker):** a API deve apontar para `postgres:5432` (nome do serviço + porta interna).  
> Se você mapear a porta do banco no host como `5431`, isso é apenas para seu PC acessar o banco — **entre containers** continua sendo `5432`.

---

## Rodando com Docker (recomendado para avaliação)

### 1) Subir banco + API + Frontend

Na raiz do projeto:

```bash
docker compose up --build
```

Acesse:
- Frontend: `http://localhost:4200`
- API: `http://localhost:8080`
- Swagger: `http://localhost:8080/swagger-ui/index.html`

### 2) Subir apenas banco + API (frontend rodando local)

```bash
docker compose up --build postgres api
```

---


## Endpoints (API)

Base URL: `http://localhost:8080`

- `POST /tasks` → cria tarefa
- `GET /tasks` → lista tarefas (filtro opcional por status via query param `?status=TODO|DOING|DONE`)
- `PUT /tasks/{id}` → atualiza tarefa (título/descrição/status conforme DTO)
- `DELETE /tasks/{id}` → remove tarefa

---

## Banco de dados

Tabela `tasks` (JPA) com campos principais:
- `id` (auto incremento)
- `title` (not null)
- `description`
- `status` (TODO/DOING/DONE)
- `priority` (LOW/MEDIUM/HIGH)
- `due_date` (timestamp)
- `created_at` (timestamp)

---