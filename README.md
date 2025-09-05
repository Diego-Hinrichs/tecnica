# API de Gestión de Tareas

API REST construida con NestJS para gestionar tareas con actualizaciones en tiempo real.

## Características

- CRUD completo para tareas
- Validación de datos con DTOs
- WebSockets para actualizaciones en tiempo real
- Paginación y filtros
- Base de datos SQLite con TypeORM
- Estadísticas de tareas

## Requisitos

- Node.js (versión 16 o superior)
- npm o yarn

## Instalación

```bash
# Clonar repositorio
git clone <url-del-repositorio>
cd postulacion

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run start:dev
```

## Uso

La API estará disponible en `http://localhost:3000`

### Endpoints principales

```
GET    /api/tasks         # Obtener todas las tareas (con paginación)
GET    /api/tasks/:id     # Obtener tarea por ID
POST   /api/tasks         # Crear nueva tarea
PUT    /api/tasks/:id     # Actualizar tarea
DELETE /api/tasks/:id     # Eliminar tarea
```

### Ejemplo de uso

```bash
# Crear una nueva tarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Mi primera tarea", "descripcion": "Descripción de la tarea"}'

# Obtener todas las tareas
curl http://localhost:3000/api/tasks

# Obtener tareas con paginación
curl "http://localhost:3000/api/tasks?page=1&limit=5"
```

## WebSockets

La aplicación emite eventos en tiempo real:

- `taskCreated`: Cuando se crea una nueva tarea
- `taskUpdated`: Cuando se actualiza una tarea
- `taskDeleted`: Cuando se elimina una tarea

## Estructura del proyecto

```
src/
├── dto/                 # Data Transfer Objects
├── entities/           # Entidades de base de datos
├── gateway/           # WebSocket Gateway
├── app.controller.ts  # Controlador principal
├── app.service.ts     # Servicios de negocio
├── app.module.ts      # Módulo principal
└── main.ts           # Punto de entrada
```

## Tecnologías utilizadas

- NestJS
- TypeORM
- SQLite
- Socket.IO
- class-validator
- class-transformer