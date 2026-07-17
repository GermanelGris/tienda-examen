# 🐶 Tienda de Perritos

Aplicación web CRUD para gestionar una tienda de perritos, desarrollada como Evaluación Final Transversal de **Introducción a Herramientas DevOps (ISY1101)**.

Automatiza el ciclo completo de integración y entrega continua (CI/CD) de una plataforma de tres capas, con despliegue orquestado en la nube.

## 🏗️ Arquitectura

```
┌───────────┐      ┌───────────┐      ┌──────────────┐
│  Frontend │─────▶│  Backend  │─────▶│  PostgreSQL  │
│  React    │ HTTP │  Express  │  SQL │  (BD relac.) │
│  (Nginx)  │      │  (API)    │      │              │
└───────────┘      └───────────┘      └──────────────┘
```

- **Frontend:** React + Vite, servido con Nginx.
- **Backend:** Node.js + Express, API REST.
- **Base de datos:** PostgreSQL.
- **Orquestación local:** Docker Compose.
- **CI/CD:** GitHub Actions (build → test → push → deploy).
- **Registro de imágenes:** Amazon ECR.
- **Despliegue en producción:** Amazon ECS Fargate.

## 📦 Stack tecnológico

| Componente | Tecnología |
|-----------|-----------|
| Frontend  | React 18, Vite, Nginx |
| Backend   | Node.js 20, Express, pg |
| Base datos| PostgreSQL 16 |
| Contenedores | Docker (Dockerfile multietapa) |
| CI/CD     | GitHub Actions |
| Registro  | Amazon ECR |
| Nube      | Amazon ECS Fargate |
| Monitoreo | AWS CloudWatch |

## 🚀 Cómo levantar el entorno local

Requisitos: Docker y Docker Compose.

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPO>
cd tienda-perritos

# 2. Crear el archivo .env a partir del ejemplo
cp .env.example .env
# (edita .env con tus valores)

# 3. Levantar todos los servicios
docker compose up --build
```

Luego:
- Frontend disponible en: http://localhost:8080
- Backend (API) en: http://localhost:3000
- Endpoint de salud: http://localhost:3000/health

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET    | `/health` | Health check |
| GET    | `/api/perritos` | Listar todos |
| GET    | `/api/perritos/:id` | Obtener uno |
| POST   | `/api/perritos` | Crear |
| PUT    | `/api/perritos/:id` | Actualizar |
| DELETE | `/api/perritos/:id` | Eliminar |

## 🔄 Pipeline CI/CD

El workflow (`.github/workflows/ci-cd.yml`) se ejecuta en cada push a `main`:

1. **Build + Test:** instala dependencias, corre los tests del backend y compila el frontend.
2. **Push:** construye las imágenes Docker y las publica en Amazon ECR, etiquetadas con el SHA del commit y `latest`.
3. **Deploy:** fuerza un nuevo despliegue del servicio en ECS Fargate.

### Secretos requeridos (GitHub Secrets)

| Secreto | Descripción |
|---------|-------------|
| `AWS_ACCESS_KEY_ID` | Credencial de acceso AWS |
| `AWS_SECRET_ACCESS_KEY` | Clave secreta AWS |
| `AWS_SESSION_TOKEN` | Token de sesión (AWS Academy) |
| `VITE_API_URL` | URL pública del backend desplegado |

> ⚠️ Las credenciales nunca se guardan en el código. Se gestionan con GitHub Secrets siguiendo el principio de mínimo privilegio (IAM).

## 📁 Estructura del proyecto

```
tienda-perritos/
├── .github/workflows/ci-cd.yml   # Pipeline CI/CD
├── backend/                      # API Express
│   ├── src/
│   ├── Dockerfile                # Multietapa
│   └── .dockerignore
├── frontend/                     # App React
│   ├── src/
│   ├── Dockerfile                # Multietapa (build + Nginx)
│   ├── nginx.conf
│   └── .dockerignore
├── db/init.sql                   # Esquema de la BD
├── docker-compose.yml            # Orquestación local
├── .env.example
└── README.md
```

## 👥 Autores

- (Nombre integrante 1)
- (Nombre integrante 2)
