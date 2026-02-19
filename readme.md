# ☕ Coffee Manager System

> **Plataforma Enterprise para la Gestión Integral de la Cadena Cafetera**

[![Java](https://img.shields.io/badge/Java-17-orange.svg?style=flat-square&logo=java)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4.3-brightgreen.svg?style=flat-square&logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-blue.svg?style=flat-square&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

## 🌟 Resumen del Proyecto

**Coffee Manager** es una aplicación Full Stack diseñada para modernizar la administración de la industria del café. Desde el censo de caficultores y fincas hasta el control de inventario en tiempo real sincronizado con las compras, el sistema ofrece una solución robusta y escalable para cooperativas o empresas comercializadoras de café.

---

## ⚡ Características Destacadas (Highlights)

- 🛡️ **Seguridad de Grado Bancario**: Implementación de JWT (JSON Web Tokens) con Spring Security, manejo de roles (Admin/Operador) y protección de endpoints a nivel de método.
- 🏗️ **Arquitectura Limpia**: Backend desacoplado por capas (Controller, Service, Repository, Model/DTO) siguiendo principios SOLID.
- 📦 **Inventario Automático**: Lógica de negocio avanzada donde la compra de café dispara actualizaciones atómicas en el stock por sede.
- 🎨 **Interfaz Premium**: Dashboard colapsable estilo AdminLTE construido con PrimeReact, Framer Motion para micro-animaciones y diseño responsivo.
- 📊 **Dashboard Estadístico**: Vista consolidada con KPIs clave (Inversión total, kilos comprados, censo de productores).

---

## 🛠️ Stack Tecnológico

### Backend

- **Core**: Java 17, Spring Boot 3.4
- **Seguridad**: Spring Security + JWT
- **Persistencia**: Spring Data JPA + MySQL
- **Documentación**: Swagger UI / OpenAPI 3.0

### Frontend

- **Framework**: React 19 + Vite
- **UI Components**: PrimeReact (Enterprise UI)
- **Styling**: Tailwind CSS v4
- **Icons & Animation**: Lucide React + Framer Motion

---

## ⚙️ Instalación y Configuración

### 1. Requisitos Previos

- **Java 17** instalado.
- **Node.js** (v18 o superior).
- **MySQL** Server corriendo.

### 2. Preparación de Base de Datos

1. Crear base de datos: `CREATE DATABASE coffee_manager;`
2. Configurar credenciales en `cafeteros/src/main/resources/application.properties`.

### 3. Ejecución del Backend

```bash
cd cafeteros
./mvnw spring-boot:run
```

- Swagger en: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- **User**: `admin` | **Password**: `admin123`

### 4. Ejecución del Frontend

```bash
cd FRONTEND
npm install
npm run dev
```

- App en: [http://localhost:5173](http://localhost:5173)

---

## � Estructura del Código

```text
├── cafeteros/              # Core API (Spring Boot)
│   ├── src/main/java/.../  # Controladores, Servicios, Seguridad
│   └── src/main/resources/ # Configuración y Propiedades
└── FRONTEND/               # Cliente (React)
    ├── src/api/            # Configuración de Axios & Interceptores
    ├── src/components/     # Layout, Sidebar, UI Elements
    └── src/pages/          # Módulos (Sedes, Compras, Inventario, etc.)
```

---


_Desarrollado como pieza de portfolio profesional para demostrar habilidades en arquitectura Full Stack por Luis Felipe Lasso Cuastumal._
