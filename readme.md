# ☕ Coffee Manager System

Sistema profesional de gestión cafetera desarrollado con **Spring Boot 3.4** y **React + PrimeReact**. Diseñado para el control administrativo de sedes, caficultores, fincas, cosechas, compras e inventario en tiempo real.

## 🚀 Tecnologías Principales

- **Backend**: Java 21, Spring Boot 3.4, Spring Security (JWT), Hibernate/JPA, MySQL.
- **Frontend**: React 19, Vite, Tailwind CSS v4, PrimeReact, Framer Motion.
- **Seguridad**: Autenticación basada en JWT con roles (ADMIN, OPERADOR).

## 🛠️ Estructura del Proyecto

```text
├── cafeteros/            # Backend (Spring Boot)
└── FRONTEND/             # Frontend (React + Vite)
```

## ⚙️ Configuración y Despliegue

### 1. Requisitos Previos

- Java 17
- Node.js (v18+)
- MySQL Server 8.0+

### 2. Base de Datos

- Crear una base de datos llamada `coffee_manager`.
- El sistema utiliza `ddl-auto: update`, por lo que las tablas se crearán automáticamente.
- Configurar credenciales en `cafeteros/src/main/resources/application.properties`.

### 3. Backend (Spring Boot)

```bash
cd cafeteros
./mvnw spring-boot:run
```

_El servidor iniciará en `http://localhost:8080`_

- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **Usuario Inicial**: `admin` / `admin123`

### 4. Frontend (React)

```bash
cd FRONTEND
npm install
npm run dev
```

_La aplicación iniciará en `http://localhost:5173`_

## 🛡️ Funcionalidades Clave

- **Seguridad Robusta**: Rutas protegidas por JWT y menú lateral colapsable dinámico según el rol.
- **Gestión Geográfica**: Control de sedes, fincas y lotes por altitud y variedad.
- **Operación de Campo**: Registro diario de cosechas y compras de café.
- **Inventario Inteligente**: Actualización automática de stock en sede al registrar una compra.
- **Panel Administrativo**: Control total de usuarios y estadísticas consolidadas.

## 🎨 Diseño

Inspirado en **AdminLTE**, con un tema oscuro (`lara-dark-amber`) optimizado para la gestión operativa y estética premium.
